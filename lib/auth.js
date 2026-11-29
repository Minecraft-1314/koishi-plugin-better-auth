"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const koishi_1 = require("koishi");
const config_1 = require("./config");
const password_1 = require("./password");
const token_1 = require("./token");
const login_1 = require("./login");
const cleanup_1 = require("./cleanup");
const notification_1 = require("./notification");
const debug_1 = require("./debug");
const extension_1 = require("./extension");
const binding_1 = require("./binding");
const path_1 = require("path");
const ADMIN_USER_ID = 0;
const ADMIN_AUTHORITY = 5;
const ADMIN_NAME_STATE = 'admin-name';
const ADMIN_PASSWORD_STATE = 'admin-password';
class AuthService extends koishi_1.Service {
    constructor(ctx, config) {
        super(ctx, 'auth');
        this.config = config;
        this.debug = new debug_1.DebugLogger(config.debug);
        this.extensions = new extension_1.ExtensionManager(this.debug);
        this.notification = new notification_1.LoginNotification(ctx, config.notification, this.debug);
        this.tokenManager = new token_1.TokenManager(ctx, config.token, this.debug, this.extensions);
        this.cleanup = new cleanup_1.CleanupService(ctx, config.cleanup, this.debug);
        this.loginHandler = new login_1.LoginHandler(ctx, config.security, this.tokenManager, this.notification, this.debug, this.extensions, this.setAuth.bind(this));
        this.binding = new binding_1.BindingHandler(ctx, config.token, this.tokenManager, this.debug, this.setAuth.bind(this));
        this.registerModels(ctx);
        this.registerEntry(ctx);
        this.registerListeners(ctx);
        this.registerAuthorizeCommand(ctx);
    }
    registerModels(ctx) {
        ctx.model.extend('user', {
            password: 'string(255)',
            config: { type: 'json', length: 65535, initial: null },
            lastLoginAt: 'timestamp',
            avatar: 'string(1024)',
            status: 'string(255)',
        });
        ctx.model.extend('token', {
            inc: 'unsigned',
            id: 'unsigned',
            type: 'string(255)',
            token: 'string(255)',
            expiredAt: 'unsigned(8)',
            createdAt: 'timestamp',
            lastUsedAt: 'timestamp',
            userAgent: 'string(255)',
            address: 'string(255)',
            fingerprint: 'string(255)',
            refreshToken: 'string(255)',
        }, { primary: 'inc', autoInc: true, unique: ['token'] });
        ctx.model.extend('refresh_token', {
            inc: 'unsigned',
            id: 'unsigned',
            token: 'string(255)',
            expiredAt: 'unsigned(8)',
            createdAt: 'timestamp',
            revoked: 'boolean',
        }, { primary: 'inc', autoInc: true, unique: ['token'] });
        ctx.model.extend('login_attempt', {
            inc: 'unsigned',
            username: 'string(255)',
            address: 'string(255)',
            fingerprint: 'string(255)',
            success: 'boolean',
            createdAt: 'timestamp',
        }, { primary: 'inc', autoInc: true });
        ctx.model.extend('auth_state', {
            key: 'string(255)',
            value: 'string(255)',
        }, { primary: 'key' });
    }
    registerEntry(ctx) {
        ctx.console.addEntry({
            dev: (0, path_1.resolve)(__dirname, '../client/index.ts'),
            prod: (0, path_1.resolve)(__dirname, '../dist'),
        });
    }
    async start() {
        this.cleanup.start();
        await this.syncAdminAccount();
    }
    async stop() {
        this.binding.dispose();
    }
    async syncAdminAccount() {
        const { enabled, username, password } = this.config.admin;
        if (!enabled)
            return;
        if (!username) {
            this.ctx.logger.warn('better-auth: 已启用管理员账号同步，但未配置用户名，请在插件配置页补全');
            return;
        }
        if (password) {
            const policyError = (0, password_1.checkPasswordPolicy)(password, this.config.security);
            if (policyError)
                this.ctx.logger.warn(`better-auth: 管理员密码不满足当前密码策略（${policyError}）`);
        }
        try {
            const [storedName] = await this.ctx.database.get('auth_state', { key: ADMIN_NAME_STATE });
            const [storedPassword] = await this.ctx.database.get('auth_state', { key: ADMIN_PASSWORD_STATE });
            const [admin] = await this.ctx.database.get('user', { id: ADMIN_USER_ID });
            const isDefaultCredentials = username === config_1.DEFAULT_ADMIN_USERNAME
                && password === config_1.DEFAULT_ADMIN_PASSWORD;
            const hasBaseline = !!storedName || !!storedPassword;
            const keepExisting = !!admin && !hasBaseline && isDefaultCredentials;
            const nameChanged = !keepExisting && storedName?.value !== username;
            const passwordChanged = !keepExisting && !!password
                && storedPassword?.value !== (0, password_1.fingerprint)(password);
            const passwordHash = passwordChanged && !(0, password_1.verifyPassword)(password, admin?.password)
                ? (0, password_1.hashPassword)(password)
                : undefined;
            if (!admin) {
                if (!password) {
                    this.ctx.logger.warn('better-auth: 管理员账号不存在，且未配置密码，请在插件配置页填写管理员密码');
                    return;
                }
                const [conflict] = await this.ctx.database.get('user', { name: username });
                if (conflict) {
                    this.ctx.logger.error(`better-auth: 管理员账号创建失败，用户名 ${username} 已被占用，请更换管理员用户名或删除同名账号`);
                    return;
                }
                await this.ctx.database.create('user', {
                    id: ADMIN_USER_ID,
                    name: username,
                    authority: ADMIN_AUTHORITY,
                    password: (0, password_1.hashPassword)(password),
                    createdAt: new Date(),
                });
                await this.recordAdminState(true, username, true, password);
                this.ctx.logger.info(`better-auth: 管理员账号 ${username} 已创建`);
                if (password === config_1.DEFAULT_ADMIN_PASSWORD) {
                    this.ctx.logger.warn('better-auth: 当前使用默认密码 123456，公网部署前请在控制台个人资料页修改');
                }
                return;
            }
            let nameSynced = !nameChanged || admin.name === username;
            if (!nameSynced) {
                const [conflict] = await this.ctx.database.get('user', { name: username });
                if (conflict && conflict.id !== ADMIN_USER_ID) {
                    this.ctx.logger.error(`better-auth: 管理员用户名同步失败，${username} 已被其他账号占用，请更换管理员用户名`);
                }
                else {
                    await this.ctx.database.set('user', { id: ADMIN_USER_ID }, { name: username });
                    nameSynced = true;
                    this.ctx.logger.info(`better-auth: 管理员账号已重命名为 ${username}`);
                }
            }
            if (passwordHash) {
                await this.ctx.database.set('user', { id: ADMIN_USER_ID }, { password: passwordHash });
                this.ctx.logger.info(`better-auth: 管理员账号 ${admin.name} 的密码已按配置更新`);
            }
            await this.recordAdminState(nameChanged && nameSynced, username, passwordChanged, password);
        }
        catch (e) {
            this.ctx.logger.error('better-auth: 同步管理员账号失败：' + (e?.message || e));
        }
    }
    async recordAdminState(nameChanged, username, passwordChanged, password) {
        const rows = [];
        if (nameChanged)
            rows.push({ key: ADMIN_NAME_STATE, value: username });
        if (passwordChanged && password)
            rows.push({ key: ADMIN_PASSWORD_STATE, value: (0, password_1.fingerprint)(password) });
        if (rows.length)
            await this.ctx.database.upsert('auth_state', rows);
    }
    async setAuth(client, auth) {
        client.auth = auth ?? undefined;
        if (auth) {
            const [tokens, bindings] = await Promise.all([
                this.ctx.database.get('token', { id: auth.id }),
                this.ctx.database.get('binding', { aid: auth.id }),
            ]);
            const safeTokens = tokens.map(({ id, token, refreshToken, ...rest }) => rest).reverse();
            const safeBindings = bindings.map(({ aid, ...rest }) => rest);
            client.send({ type: 'data', body: { key: 'user', value: { ...auth, tokens: safeTokens, bindings: safeBindings } } });
        }
        else {
            client.send({ type: 'data', body: { key: 'user', value: null } });
        }
        client.ctx.emit('console/connection', client);
        client.refresh();
    }
    registerListeners(ctx) {
        const self = this;
        ctx.console.addListener('login/platform', async function (platform, pid) {
            return self.binding.requestBind(this, platform, pid);
        });
        ctx.console.addListener('login/password', async function (name, password, remember = false, deviceFingerprint = '') {
            await self.loginHandler.handlePasswordLogin(this, name, password, remember, deviceFingerprint);
        });
        ctx.console.addListener('login/token', async function (aid, token) {
            await self.loginHandler.handleTokenLogin(this, aid, token);
        });
        ctx.console.addListener('login/refresh', async function (refreshToken) {
            await self.loginHandler.handleRefreshLogin(this, refreshToken);
        });
        ctx.middleware((session, next) => self.binding.handleMessage(session, () => next()), true);
        ctx.on('console/intercept', async (client, listener) => {
            if (!listener.authority)
                return false;
            if (!client.auth)
                return true;
            if (client.auth.expiredAt <= Date.now())
                return true;
            if (client.auth.authority < listener.authority)
                return true;
            const idleTimeoutMs = (self.config.security.idleTimeout ?? 1800) * 1000;
            if (idleTimeoutMs > 0 && client.auth.lastUsedAt) {
                const last = new Date(client.auth.lastUsedAt).getTime();
                if (Date.now() - last > idleTimeoutMs) {
                    await self.setAuth(client, null);
                    return true;
                }
            }
            return false;
        });
        ctx.console.addListener('user/heartbeat', async function () {
            if (!this.auth)
                return;
            const now = new Date();
            await ctx.database.set('token', { token: this.auth.token }, { lastUsedAt: now });
            this.auth.lastUsedAt = now;
        });
        ctx.console.addListener('user/delete-token', async function (inc) {
            if (!this.auth)
                throw new Error('请先登录。');
            const data = await self.tokenManager.revokeOne(inc, this.auth.id);
            if (!data)
                throw new Error('令牌不存在。');
            const [current] = await ctx.database.get('token', { token: this.auth.token });
            if (current && current.inc === inc) {
                await self.setAuth(this, null);
            }
            else {
                await self.setAuth(this, this.auth);
            }
        });
        ctx.console.addListener('user/delete-tokens', async function (incs) {
            if (!this.auth)
                throw new Error('请先登录。');
            if (!incs?.length)
                return;
            const [current] = await ctx.database.get('token', { token: this.auth.token });
            const revoked = await self.tokenManager.revokeBatch(incs, this.auth.id);
            if (!revoked)
                throw new Error('部分会话不存在或不属于当前账号。');
            if (current && incs.includes(current.inc)) {
                await self.setAuth(this, null);
            }
            else {
                await self.setAuth(this, this.auth);
            }
        });
        ctx.console.addListener('user/logout', async function () {
            if (this.auth) {
                const [current] = await ctx.database.get('token', { token: this.auth.token });
                await ctx.database.remove('token', { token: this.auth.token });
                if (current?.refreshToken) {
                    await ctx.database.set('refresh_token', { token: current.refreshToken }, { revoked: true });
                }
            }
            await self.setAuth(this, null);
        });
        ctx.console.addListener('user/unbind', async function (platform, pid) {
            await self.binding.unbind(this, platform, pid);
        });
        ctx.console.addListener('user/update', async function (data) {
            if (!this.auth)
                throw new Error('请先登录。');
            const { name, password } = data;
            const patch = {};
            if (name !== undefined) {
                if (!name)
                    throw new Error('用户名不能为空。');
                if (name !== this.auth.name) {
                    const [duplicate] = await ctx.database.get('user', { name });
                    if (duplicate && duplicate.id !== this.auth.id)
                        throw new Error('用户名已被占用。');
                }
                patch.name = name;
            }
            if (data.config !== undefined)
                patch.config = data.config;
            if (data.avatar !== undefined)
                patch.avatar = data.avatar;
            if (password !== undefined) {
                if (!password)
                    throw new Error('新密码不能为空，如需修改请填写新密码。');
                const policyError = (0, password_1.checkPasswordPolicy)(password, self.config.security);
                if (policyError)
                    throw new Error(policyError + '。');
                patch.password = (0, password_1.hashPassword)(password);
            }
            if (!Object.keys(patch).length)
                return;
            await ctx.database.set('user', { id: this.auth.id }, patch);
            if (patch.name)
                this.auth.name = patch.name;
            if (patch.config !== undefined)
                this.auth.config = patch.config;
            if (patch.avatar !== undefined)
                this.auth.avatar = patch.avatar;
            if (patch.password && self.config.token.revokeOnPasswordChange) {
                await self.tokenManager.revokeAll(this.auth.id, this.auth.token);
            }
            await self.setAuth(this, this.auth);
        });
    }
    registerAuthorizeCommand(ctx) {
        if (ctx.$commander.get('user/authorize') || ctx.$commander.get('auth'))
            return;
        const command = ctx.command('user/authorize <value:natural>', '设置用户权限（超级管理员）', { authority: 4 })
            .alias('auth')
            .userFields(['authority']);
        command.option('user', '-u [user:user]', { authority: 3 });
        command.action(async (argv, value) => {
            const session = argv.session;
            const options = argv.options;
            const raw = options?.user;
            let platform = session.platform;
            let userId = session.userId;
            if (raw) {
                if (typeof raw !== 'string')
                    return '用户参数格式无效，应为 @platform:id。';
                const index = raw.indexOf(':');
                if (index <= 0 || index >= raw.length - 1)
                    return '用户参数格式无效，应为 @platform:id。';
                platform = raw.slice(0, index);
                userId = raw.slice(index + 1);
            }
            if (!Number.isFinite(value) || value < 0 || value > 15)
                return '权限值必须是 0 到 15 之间的整数。';
            const caller = await ctx.database.getUser(session.platform, session.userId, ['authority']);
            const callerAuthority = caller?.authority ?? 0;
            const isSelf = platform === session.platform && userId === session.userId;
            const target = isSelf ? caller : await ctx.database.getUser(platform, userId, ['authority']);
            if (!target)
                return '目标用户不存在，请先让该用户与机器人对话。';
            if (value > callerAuthority || target.authority > callerAuthority)
                return session.text('internal.low-authority');
            const previous = target.authority;
            try {
                await ctx.database.setUser(platform, userId, { authority: value });
            }
            catch (e) {
                try {
                    await ctx.database.setUser(platform, userId, { authority: previous });
                }
                catch { }
                throw e;
            }
            if (session.user && isSelf)
                session.user.authority = value;
            return `已将 ${platform}:${userId} 的权限设为 ${value}。`;
        });
    }
}
AuthService.inject = ['console', 'database'];
AuthService.Config = config_1.PluginSchema;
(function (AuthService) {
    AuthService.filter = false;
})(AuthService || (AuthService = {}));
exports.default = AuthService;
