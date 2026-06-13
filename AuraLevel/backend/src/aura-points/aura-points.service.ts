import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuraPointsService {
  constructor(private prisma: PrismaService) {}

  async getMyPoints(userId: string) {
    const points = await this.prisma.auraPoints.findUnique({ where: { userId } });
    if (!points) throw new NotFoundException('Points record not found');
    return points;
  }

  async getHistory(userId: string) {
    const points = await this.getMyPoints(userId);
    return this.prisma.auraPointHistory.findMany({
      where: { auraPointsId: points.id },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async addPoints(userId: string, amount: number, source: string, description?: string) {
    const points = await this.prisma.auraPoints.update({
      where: { userId },
      data: {
        totalPoints: { increment: amount },
        weeklyPoints: { increment: amount },
        monthlyPoints: { increment: amount },
        allTimePoints: { increment: amount },
      },
    });

    await this.prisma.auraPointHistory.create({
      data: {
        userId,
        auraPointsId: points.id,
        amount,
        transactionType: 'EARN',
        source,
        description,
      },
    });

    return points;
  }

  async deductPoints(userId: string, amount: number, source: string, description?: string) {
    const points = await this.prisma.auraPoints.update({
      where: { userId },
      data: {
        totalPoints: { decrement: amount },
      },
    });

    await this.prisma.auraPointHistory.create({
      data: {
        userId,
        auraPointsId: points.id,
        amount,
        transactionType: 'DEDUCT',
        source,
        description,
      },
    });

    return points;
  }
}
