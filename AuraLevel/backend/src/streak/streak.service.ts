import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuraPointsService } from '../aura-points/aura-points.service';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class StreakService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auraPointsService: AuraPointsService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async getMyStreak(userId: string) {
    let streak = await this.prisma.streak.findUnique({ where: { userId } });
    
    // If not exists, create an initial record
    if (!streak) {
        streak = await this.prisma.streak.create({
            data: { userId, currentStreak: 0, longestStreak: 0 }
        });
    }
    return streak;
  }

  async recordActivity(userId: string) {
    const streak = await this.getMyStreak(userId);
    const now = new Date();
    
    let updatedStreak;
    if (!streak.lastCheckIn) {
      // First activity ever
      updatedStreak = await this.prisma.streak.update({
        where: { userId },
        data: {
          currentStreak: 1,
          longestStreak: 1,
          lastCheckIn: now,
        },
      });
      this.eventEmitter.emit('streak.updated', { userId, currentStreak: updatedStreak.currentStreak });
      return updatedStreak;
    }


    const lastCheckIn = new Date(streak.lastCheckIn);
    // Normalize dates to start of day for comparison
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfLastCheckIn = new Date(lastCheckIn.getFullYear(), lastCheckIn.getMonth(), lastCheckIn.getDate());
    
    const diffTime = Math.abs(startOfToday.getTime() - startOfLastCheckIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      // Already checked in today
      return streak;
    } else if (diffDays === 1) {
      // Checked in yesterday, streak continues
      const newStreak = streak.currentStreak + 1;
      updatedStreak = await this.prisma.streak.update({
        where: { userId },
        data: {
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, streak.longestStreak),
          lastCheckIn: now,
        }
      });
    } else {
      // Missed a day
      // Future architecture: check streak freezes here
      updatedStreak = await this.prisma.streak.update({
        where: { userId },
        data: {
          currentStreak: 1, // Reset
          lastCheckIn: now,
        }
      });
    }

    if (updatedStreak) {
      this.eventEmitter.emit('streak.updated', { userId, currentStreak: updatedStreak.currentStreak });
      return updatedStreak;
    }
  }
}

