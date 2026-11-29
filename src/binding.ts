import { Context, Session, Next } from 'koishi'
import { Client } from '@koishijs/console'
import { TokenConfig } from './config'
import { TokenManager } from './token'
import { DebugLogger } from './debug'
import { Auth, PlatformLoginState } from './types'

type SetAuthFn = (client: Client, auth: Auth | null) => Promise<void>

interface BindingState {
  token: string
  expiredAt: number
  client: Client
  dispose: () => void
}

export class BindingHandler {
  private states: Record<string, BindingState> = Object.create(null)

  constructor(
    private ctx: Context,
    private config: TokenConfig,
    private tokenManager: TokenManager,
    private debug: DebugLogger,
    private setAuth: SetAuthFn,
  ) {}

  async requestBind(client: Client, platform: string, pid: string): Promise<PlatformLoginState> {
    if (!platform || !pid) throw new Error('平台和账号 ID 不能为空。')
    const user = await this.ctx.database.getUser(platform, pid, ['id', 'name'])
    if (!user) throw new Error('找不到此账户，请先使用该账号与机器人对话。')
    if (client.auth?.id === user.id) throw new Error('你已经绑定了此账户。')

    const key = `${platform}:${pid}`
    this.clearState(key)

    const token = String(Math.floor(Math.random() * 1000000)).padStart(6, '0')
    const expireMs = (this.config.loginTokenExpire ?? 600) * 1000
    const expiredAt = Date.now() + expireMs
    const timer = setTimeout(() => this.clearState(key), expireMs)

    const onClose = () => this.clearState(key)
    client.socket.addEventListener('close', onClose)

    const state: BindingState = {
      token,
      expiredAt,
      client,
      dispose: () => {
        clearTimeout(timer)
        client.socket.removeEventListener('close', onClose)
        if (this.states[key] === state) delete this.states[key]
      },
    }
    this.states[key] = state

    this.debug.login(`生成绑定验证码: ${key}`)
    return { id: user.id, name: user.name, token, expiredAt }
  }

  private clearState(key: string) {
    const state = this.states[key]
    if (state) state.dispose()
  }

  async handleMessage(session: Session, next: Next) {
    const key = session.uid
    const state = this.states[key]
    if (!state) return next()
    if (state.token !== session.stripped?.content) return next()
    if (state.expiredAt <= Date.now()) {
      this.clearState(key)
      return next()
    }

    const { platform, userId: pid } = session
    const client = state.client
    this.clearState(key)

    if (client.auth) {
      const [existing] = await this.ctx.database.get('binding', { platform, pid }, ['aid', 'bid'])
      const previousAid = existing?.aid
      await this.ctx.database.set('binding', { platform, pid }, { aid: client.auth.id })
      try {
        await this.setAuth(client, client.auth)
      } catch (e) {
        if (previousAid !== undefined) {
          await this.ctx.database.set('binding', { platform, pid }, { aid: previousAid })
        } else {
          await this.ctx.database.remove('binding', { platform, pid })
        }
        throw e
      }
    } else {
      const user = await session.observeUser(['id', 'name', 'authority', 'config'])
      const authData = await this.tokenManager.create(client, 'platform', {
        id: user.id,
        name: user.name,
        authority: user.authority,
        config: user.config,
      })
      try {
        await this.setAuth(client, authData)
      } catch (e) {
        await this.tokenManager.revokeOneByToken(authData.token)
        throw e
      }
    }

    this.debug.login(`平台绑定成功: ${key}`)
  }

  async unbind(client: Client, platform: string, pid: string) {
    if (!client.auth) throw new Error('请先登录。')
    const bindings = await this.ctx.database.get('binding', { aid: client.auth.id })
    const binding = bindings.find(item => item.platform === platform && item.pid === pid)
    if (!binding) throw new Error('绑定不存在。')

    if (binding.aid !== binding.bid) {
      await this.ctx.database.set('binding', { platform, pid }, { aid: binding.bid })
      try {
        await this.setAuth(client, client.auth)
      } catch (e) {
        await this.ctx.database.set('binding', { platform, pid }, { aid: binding.aid })
        throw e
      }
    } else if (bindings.filter(item => item.aid === item.bid).length === 1) {
      throw new Error('无法解除绑定。')
    } else {
      await this.ctx.database.remove('binding', { platform, pid })
      try {
        await this.setAuth(client, client.auth)
      } catch (e) {
        await this.ctx.database.create('binding', binding)
        throw e
      }
    }
  }

  dispose() {
    for (const key of Object.keys(this.states)) this.clearState(key)
  }
}
