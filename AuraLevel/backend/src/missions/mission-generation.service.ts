import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MissionGenerationStrategy } from './mission-generation.strategy';
import { MissionStatus } from '@prisma/client';

@Injectable()
export class MissionGenerationService {
  private readonly logger = new Logger(MissionGenerationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly strategy: MissionGenerationStrategy,
  ) {}

  async generateDailyMissionsForUser(userId: string): Promise<void> {
    this.logger.log(`Generating daily missions for user ${userId}`);

    // Fetch user context
    const [level, streak, profile] = await Promise.all([
      this.prisma.level.findUnique({ where: { userId } }),
      this.prisma.streak.findUnique({ where: { userId } }),
      this.prisma.profile.findUnique({ where: { userId }, select: { fitnessGoal: true } }),
    ]);

    const levelNumber = level?.levelNumber ?? 1;
    const currentStreak = streak?.currentStreak ?? 0;
    const fitnessGoal = profile?.fitnessGoal ?? undefined;

    // Generate via the injected strategy
    const missions = await this.strategy.generateDailyMissions(
      userId,
      levelNumber,
      fitnessGoal,
      currentStreak,
    );

    // Calculate today's expiry (midnight tonight)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    // Persist missions + progress rows in a transaction
    for (const mission of missions) {
      const created = await this.prisma.mission.create({
        data: {
          title: mission.title,
          description: mission.description,
          instructions: mission.instructions,
          category: mission.category,
          difficulty: mission.difficulty,
          pointsReward: mission.pointsReward,
          experienceReward: mission.experienceReward,
          targetValue: mission.targetValue,
          unit: mission.unit,
          fitnessGoal: mission.fitnessGoal ?? null,
          isAiGenerated: mission.isAiGenerated,
          isActive: true,
          expiresAt: tomorrow,
        },
      });

      // Create the user's progress record
      await this.prisma.missionProgress.upsert({
        where: { userId_missionId: { userId, missionId: created.id } },
        update: {},
        create: {
          userId,
          missionId: created.id,
          status: MissionStatus.PENDING,
          currentValue: 0,
          dueDate: tomorrow,
        },
      });
    }

    this.logger.log(
      `Created ${missions.length} daily missions for user ${userId}`,
    );
  }

  async expireOldMissions(): Promise<void> {
    const now = new Date();

    // Expire missions that have passed their expiry date
    const { count } = await this.prisma.mission.updateMany({
      where: {
        isActive: true,
        expiresAt: { lte: now },
      },
      data: { isActive: false },
    });

    // Mark any still-pending progress as EXPIRED
    await this.prisma.missionProgress.updateMany({
      where: {
        status: { in: [MissionStatus.PENDING, MissionStatus.IN_PROGRESS] },
        mission: { expiresAt: { lte: now } },
      },
      data: { status: MissionStatus.EXPIRED },
    });

    this.logger.log(`Expired ${count} old missions`);
  }
}
