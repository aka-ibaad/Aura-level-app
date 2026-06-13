import { CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class FirebaseAuthGuard implements CanActivate {
    private readonly configService;
    private readonly logger;
    private firebaseApp;
    constructor(configService: ConfigService);
    private initFirebase;
    canActivate(context: ExecutionContext): Promise<boolean>;
}
