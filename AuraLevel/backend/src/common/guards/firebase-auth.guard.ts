import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type { Request } from 'express';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  private readonly logger = new Logger(FirebaseAuthGuard.name);
  private firebaseApp: App | null = null;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.initFirebase();
  }

  private initFirebase() {
    if (getApps().length === 0) {
      const projectId = this.configService.get<string>('FIREBASE_PROJECT_ID');
      const clientEmail = this.configService.get<string>('FIREBASE_CLIENT_EMAIL');
      const privateKey = this.configService
        .get<string>('FIREBASE_PRIVATE_KEY')
        ?.replace(/\\n/g, '\n');

      if (projectId && clientEmail && privateKey) {
        this.firebaseApp = initializeApp({
          credential: cert({
            projectId,
            clientEmail,
            privateKey,
          }),
        });
      } else {
        this.logger.warn(
          'Firebase credentials not configured — auth guard will reject all requests',
        );
      }
    } else {
      this.firebaseApp = getApps()[0]!;
    }
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }

    const token = authHeader.split('Bearer ')[1];
    if (!token) {
      throw new UnauthorizedException('Token not provided');
    }

    if (!this.firebaseApp) {
      throw new UnauthorizedException('Firebase not configured');
    }

    try {
      const decodedToken = await getAuth(this.firebaseApp).verifyIdToken(token);
      const user = await this.prisma.user.findUnique({
        where: { firebaseUid: decodedToken.uid },
        select: { id: true, role: true, email: true, firebaseUid: true },
      });

      if (!user) {
        throw new UnauthorizedException('User is not registered');
      }

      (request as any).user = {
        sub: user.id,
        role: user.role,
        firebaseUid: user.firebaseUid,
        email: user.email || decodedToken.email,
        emailVerified: decodedToken.email_verified,
      };
      return true;
    } catch (error) {
      this.logger.error(`Token verification failed: ${error}`);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
