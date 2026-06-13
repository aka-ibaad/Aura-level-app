import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LevelService {
  constructor(private prisma: PrismaService) {}

  async getMyLevel(userId: string) {
    const level = await this.prisma.level.findUnique({ where: { userId } });
    if (!level) throw new NotFoundException('Level record not found');
    return level;
  }

  async getProgress(userId: string) {
    const level = await this.getMyLevel(userId);
    const xpNeededForNext = level.nextLevelXp;
    const progressPercentage = xpNeededForNext > 0 ? (level.experience / xpNeededForNext) * 100 : 100;
    
    return {
      currentLevel: level.levelNumber,
      currentXp: level.experience,
      xpNeededForNext,
      progressPercentage: Math.min(progressPercentage, 100),
    };
  }
}
