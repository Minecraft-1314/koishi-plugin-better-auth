import { Context, Session, Next } from 'koishi';
import { Client } from '@koishijs/console';
import { TokenConfig } from './config';
import { TokenManager } from './token';
import { DebugLogger } from './debug';
import { Auth, PlatformLoginState } from './types';
type SetAuthFn = (client: Client, auth: Auth | null) => Promise<void>;
export declare class BindingHandler {
    private ctx;
    private config;
    private tokenManager;
    private debug;
    private setAuth;
    private states;
    constructor(ctx: Context, config: TokenConfig, tokenManager: TokenManager, debug: DebugLogger, setAuth: SetAuthFn);
    requestBind(client: Client, platform: string, pid: string): Promise<PlatformLoginState>;
    private clearState;
    handleMessage(session: Session, next: Next): Promise<void | import("koishi").Fragment>;
    unbind(client: Client, platform: string, pid: string): Promise<void>;
    dispose(): void;
}
export {};
