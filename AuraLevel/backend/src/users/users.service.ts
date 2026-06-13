import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getMe(firebaseUid: string) {
    const user = await this.prisma.user.findUnique({
      where: { firebaseUid },
      include: {
        profile: true,
        auraPoints: true,
        level: true,
      }
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateMe(firebaseUid: string, data: { username?: string }) {
    return this.prisma.user.update({
      where: { firebaseUid },
      data,
    });
  }
}
