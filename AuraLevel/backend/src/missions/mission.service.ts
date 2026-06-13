import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MissionStatus } from '@prisma/client';

@Injectable()
export class MissionService {
  constructor(private readonly prisma: PrismaService) {}

  /** GET /missions/today – return today's active missions for the user */
  async getTodaysMissions(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const progress = await this.prisma.missionProgress.findMany({
      where: {
        userId,
        createdAt: { gte: today },
        status: { not: MissionStatus.EXPIRED },
      },
      include: {
        mission: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    return progress.map((p) => ({
      progressId: p.id,
      missionId: p.missionId,
      title: p.mission.title,
      description: p.mission.description,
      instructions: p.mission.instructions,
      category: p.mission.category,
      difficulty: p.mission.difficulty,
      pointsReward: p.mission.pointsReward,
      experienceReward: p.mission.experienceReward,
      targetValue: p.mission.targetValue,
      currentValue: p.currentValue,
      unit: p.mission.unit,
      status: p.status,
      completedAt: p.completedAt,
      expiresAt: p.mission.expiresAt,
    }));
  }

  /** GET /missions/history – paginated completed missions */
  async getMissionHistory(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.missionProgress.findMany({
        where: {
          userId,
          status: MissionStatus.COMPLETED,
        },
        include: { mission: true },
        orderBy: { completedAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.missionProgress.count({
        where: { userId, status: MissionStatus.COMPLETED },
      }),
    ]);

    return {
      data: items.map((p) => ({
        progressId: p.id,
        missionId: p.missionId,
        title: p.mission.title,
        category: p.mission.category,
        difficulty: p.mission.difficulty,
        pointsReward: p.mission.pointsReward,
        experienceReward: p.mission.experienceReward,
        completedAt: p.completedAt,
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  /** GET /missions/:id – single mission with progress */
  async getMissionById(missionId: string, userId: string) {
    const mission = await this.prisma.mission.findUnique({
      where: { id: missionId },
      include: {
        progress: {
          where: { userId },
          take: 1,
        },
      },
    });

    if (!mission) throw new NotFoundException('Mission not found');

    const progress = mission.progress[0] ?? null;
    return { ...mission, userProgress: progress };
  }
}
