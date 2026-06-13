import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OnEvent } from '@nestjs/event-emitter';
import { AuraPointsService } from '../aura-points/aura-points.service';
import { TransactionType } from '@prisma/client';

export const ACHIEVEMENT_CODES = {
  FIRST_MISSION: 'FIRST_MISSION',
  STREAK_7: 'STREAK_7',
  STREAK_30: 'STREAK_30',
  LEVEL_5: 'LEVEL_5',
  LEVEL_10: 'LEVEL_10',
  LEVEL_25: 'LEVEL_25',
};

@Injectable()
export class AchievementService {
  private readonly logger = new Logger(AchievementService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly auraPointsService: AuraPointsService,
  ) {}

  async getAllTemplates() {
    return this.prisma.achievementTemplate.findMany();
  }

  async getUserAchievements(userId: string) {
    return this.prisma.userAchievement.findMany({
      where: { userId },
      include: { achievementTemplate: true },
    });
  }

  async checkAllAchievements(userId: string) {
    // Manually trigger checks for everything
    await this.checkMissionAchievements(userId);
    await this.checkStreakAchievements(userId);
    await this.checkLevelAchievements(userId);
    return { message: 'Checks completed' };
  }

  private async unlockAchievement(userId: string, code: string) {
    const template = await this.prisma.achievementTemplate.findUnique({
      where: { code },
    });

    if (!template) {
      this.logger.warn(`Achievement template not found: ${code}`);
      return;
    }

    const existing = await this.prisma.userAchievement.findUnique({
      where: {
        userId_achievementTemplateId: {
          userId,
          achievementTemplateId: template.id,
        },
      },
    });

    if (existing) return; // Already unlocked

    await this.prisma.userAchievement.create({
      data: {
        userId,
        achievementTemplateId: template.id,
        unlockedAt: new Date(),
      },
    });

    this.logger.log(`User ${userId} unlocked achievement ${code}`);

    // Award points
    if (template.points > 0) {
      await this.auraPointsService.addPoints(
        userId,
        template.points,
        'ACHIEVEMENT',
        `Achievement Unlocked: ${template.name}`,
      );
    }
  }

  // EVENT LISTENERS

  @OnEvent('mission.completed')
  async handleMissionCompleted(payload: { userId: string; missionId: string }) {
    await this.checkMissionAchievements(payload.userId);
  }

  @OnEvent('streak.updated')
  async handleStreakUpdated(payload: { userId: string; currentStreak: number }) {
    await this.checkStreakAchievements(payload.userId, payload.currentStreak);
  }

  @OnEvent('level.up')
  async handleLevelUp(payload: { userId: string; newLevel: number }) {
    await this.checkLevelAchievements(payload.userId, payload.newLevel);
  }

  // CHECKERS

  private async checkMissionAchievements(userId: string) {
    const count = await this.prisma.missionProgress.count({
      where: { userId, status: 'COMPLETED' },
    });

    if (count >= 1) {
      await this.unlockAchievement(userId, ACHIEVEMENT_CODES.FIRST_MISSION);
    }
  }

  private async checkStreakAchievements(userId: string, currentStreak?: number) {
    let streak = currentStreak;
    if (streak === undefined) {
      const s = await this.prisma.streak.findUnique({ where: { userId } });
      streak = s?.currentStreak || 0;
    }

    if (streak >= 7) await this.unlockAchievement(userId, ACHIEVEMENT_CODES.STREAK_7);
    if (streak >= 30) await this.unlockAchievement(userId, ACHIEVEMENT_CODES.STREAK_30);
  }

  private async checkLevelAchievements(userId: string, currentLevel?: number) {
    let level = currentLevel;
    if (level === undefined) {
      const l = await this.prisma.level.findUnique({ where: { userId } });
      level = l?.levelNumber || 1;
    }

    if (level >= 5) await this.unlockAchievement(userId, ACHIEVEMENT_CODES.LEVEL_5);
    if (level >= 10) await this.unlockAchievement(userId, ACHIEVEMENT_CODES.LEVEL_10);
    if (level >= 25) await this.unlockAchievement(userId, ACHIEVEMENT_CODES.LEVEL_25);
  }
}
