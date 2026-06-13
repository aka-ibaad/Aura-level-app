import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StreakService {
  constructor(private prisma: PrismaService) {}

  async getMyStreak(userId: string) {
    let streak = await this.prisma.streak.findUnique({ where: { userId } });
    
    // If not exists, create an initial mock record for MVP
    if (!streak) {
        streak = await this.prisma.streak.create({
            data: { userId, currentStreak: 0, longestStreak: 0 }
        });
    }
    return streak;
  }
}
