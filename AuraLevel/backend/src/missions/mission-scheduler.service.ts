import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { MissionGenerationService } from './mission-generation.service';

@Injectable()
export class MissionSchedulerService {
  private readonly logger = new Logger(MissionSchedulerService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly generationService: MissionGenerationService,
  ) {}

  /**
   * Run every day at midnight to:
   * 1. Expire previous day's missions
   * 2. Generate fresh daily missions for all active users
   */
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleMidnightRefresh(): Promise<void> {
    this.logger.log('⏰ Midnight mission refresh started');

    // Step 1: Expire old missions
    await this.generationService.expireOldMissions();

    // Step 2: Generate for all active (non-banned) users
    const users = await this.prisma.user.findMany({
      where: { isBanned: false, deletedAt: null },
      select: { id: true },
    });

    this.logger.log(`Generating missions for ${users.length} users...`);

    // Sequential generation to avoid DB overload (can be parallelised later with queue)
    for (const user of users) {
      try {
        await this.generationService.generateDailyMissionsForUser(user.id);
      } catch (err) {
        this.logger.error(
          `Failed to generate missions for user ${user.id}: ${err.message}`,
        );
      }
    }

    this.logger.log('✅ Midnight mission refresh complete');
  }
}
