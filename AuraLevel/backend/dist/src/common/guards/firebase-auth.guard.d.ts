import { CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
export declare class FirebaseAuthGuard implements CanActivate {
    private readonly configService;
    private readonly prisma;
    private readonly logger;
    private firebaseApp;
    constructor(configService: ConfigService, prisma: PrismaService);
    private initFirebase;
    canActivate(context: ExecutionContext): Promise<boolean>;
}
