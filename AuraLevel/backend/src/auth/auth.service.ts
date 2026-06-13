import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { getAuth } from 'firebase-admin/auth';
import { getApps } from 'firebase-admin/app';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(firebaseToken: string) {
    try {
      const app = getApps()[0];
      const decoded = await getAuth(app).verifyIdToken(firebaseToken);
      
      let user = await this.prisma.user.findUnique({
        where: { firebaseUid: decoded.uid },
      });

      if (!user) {
        user = await this.prisma.user.create({
          data: {
            firebaseUid: decoded.uid,
            email: decoded.email || '',
            username: `user_${decoded.uid.substring(0, 8)}`,
            profile: { create: {} },
            auraPoints: { create: {} },
            level: { create: {} },
            streak: { create: {} },
          },
        });
      }

      const payload = { sub: user.id, email: user.email, role: user.role };
      
      return {
        access_token: await this.jwtService.signAsync(payload, { expiresIn: '1h' }),
        refresh_token: await this.jwtService.signAsync(payload, { expiresIn: '7d' }),
        user,
      };
    } catch (e) {
      this.logger.error(e);
      throw new UnauthorizedException('Invalid Firebase Token');
    }
  }

  async register(firebaseToken: string, username: string) {
    // Simplified: handles initial profile creation
    const app = getApps()[0];
    const decoded = await getAuth(app).verifyIdToken(firebaseToken);
    
    const existingUser = await this.prisma.user.findUnique({ where: { firebaseUid: decoded.uid } });
    if (existingUser) throw new UnauthorizedException('User already exists');

    const user = await this.prisma.user.create({
      data: {
        firebaseUid: decoded.uid,
        email: decoded.email || '',
        username,
        profile: { create: {} },
        auraPoints: { create: {} },
        level: { create: {} },
        streak: { create: {} },
      },
    });

    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: await this.jwtService.signAsync(payload, { expiresIn: '1h' }),
      refresh_token: await this.jwtService.signAsync(payload, { expiresIn: '7d' }),
      user,
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken);
      const newPayload = { sub: payload.sub, email: payload.email, role: payload.role };
      return {
        access_token: await this.jwtService.signAsync(newPayload, { expiresIn: '1h' }),
        refresh_token: await this.jwtService.signAsync(newPayload, { expiresIn: '7d' }),
      };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
