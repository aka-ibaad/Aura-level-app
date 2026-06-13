import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuraPointsService } from '../aura-points/aura-points.service';
import { LevelService } from '../level/level.service';
import { StreakService } from '../streak/streak.service';
import { MissionStatus, TransactionType } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class MissionProgressService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auraPointsService: AuraPointsService,
    private readonly levelService: LevelService,
    private readonly streakService: StreakService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** POST /missions/:id/progress – log incremental progress */
  async updateProgress(
    missionId: string,
    userId: string,
    currentValue: number,
  ) {
    const progress = await this.prisma.missionProgress.findUnique({
      where: { userId_missionId: { userId, missionId } },
      include: { mission: true },
    });

    if (!progress) throw new NotFoundException('Mission progress record not found');

    if (progress.status === MissionStatus.COMPLETED) {
      throw new BadRequestException('Mission is already completed');
    }

    if (progress.status === MissionStatus.EXPIRED) {
      throw new BadRequestException('Mission has expired');
    }

    const newValue = Math.max(progress.currentValue, currentValue);
    const targetValue = progress.mission.targetValue;

    // Auto-complete when target is reached
    const isCompleted = targetValue !== null && newValue >= targetValue;
    const newStatus = isCompleted
      ? MissionStatus.COMPLETED
      : MissionStatus.IN_PROGRESS;

    const updated = await this.prisma.missionProgress.update({
      where: { userId_missionId: { userId, missionId } },
      data: {
        currentValue: newValue,
        status: newStatus,
        completedAt: isCompleted ? new Date() : null,
      },
      include: { mission: true },
    });

    if (isCompleted) {
      await this.awardRewards(userId, updated.mission);
      this.eventEmitter.emit('mission.completed', { userId, missionId });
    }

    return updated;
  }

  /** POST /missions/:id/complete – manually mark a mission as complete */
  async completeMission(missionId: string, userId: string) {
    const progress = await this.prisma.missionProgress.findUnique({
      where: { userId_missionId: { userId, missionId } },
      include: { mission: true },
    });

    if (!progress) throw new NotFoundException('Mission progress record not found');

    if (progress.status === MissionStatus.COMPLETED) {
      throw new BadRequestException('Mission is already completed');
    }

    if (progress.status === MissionStatus.EXPIRED) {
      throw new BadRequestException('Mission has expired');
    }

    const updated = await this.prisma.missionProgress.update({
      where: { userId_missionId: { userId, missionId } },
      data: {
        status: MissionStatus.COMPLETED,
        currentValue: progress.mission.targetValue ?? progress.currentValue,
        completedAt: new Date(),
      },
      include: { mission: true },
    });

    await this.awardRewards(userId, updated.mission);
    this.eventEmitter.emit('mission.completed', { userId, missionId });

    return updated;
  }

  /** Award Aura Points, XP and update streak on mission completion */
  private async awardRewards(
    userId: string,
    mission: { id: string; title: string; pointsReward: number; experienceReward: number },
  ): Promise<void> {
    await Promise.all([
      this.auraPointsService.addPoints(
        userId,
        mission.pointsReward,
        'MISSION',
        `Completed mission: ${mission.title}`,
      ),
      this.levelService.addExperience(userId, mission.experienceReward),
      this.streakService.recordActivity(userId),
    ]);
  }
}
