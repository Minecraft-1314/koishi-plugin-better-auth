import { Context, Schema, Service } from 'koishi';
import { Client } from '@koishijs/console';
import { PluginConfig } from './config';
import { TokenManager } from './token';
import { LoginHandler } from './login';
import { CleanupService } from './cleanup';
import { LoginNotification } from './notification';
import { DebugLogger } from './debug';
import { ExtensionManager } from './extension';
import { BindingHandler } from './binding';
import { Auth } from './types';
declare class AuthService extends Service {
    config: PluginConfig;
    static inject: string[];
    static Config: Schema<PluginConfig>;
    tokenManager: TokenManager;
    loginHandler: LoginHandler;
    cleanup: CleanupService;
    notification: LoginNotification;
    debug: DebugLogger;
    extensions: ExtensionManager;
    binding: BindingHandler;
    constructor(ctx: Context, config: PluginConfig);
    private registerModels;
    private registerEntry;
    start(): Promise<void>;
    stop(): Promise<void>;
    private syncAdminAccount;
    private recordAdminState;
    setAuth(client: Client, auth: Auth | null): Promise<void>;
    private registerListeners;
    private registerAuthorizeCommand;
}
declare namespace AuthService {
    const filter = false;
}
export default AuthService;
