import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LevelService {
  constructor(private prisma: PrismaService) {}

  async getMyLevel(userId: string) {
    let level = await this.prisma.level.findUnique({ where: { userId } });
    if (!level) {
      // Create default level if not exists
      level = await this.prisma.level.create({
        data: { userId, levelNumber: 1, experience: 0, nextLevelXp: this.calculateNextLevelRequirement(1) }
      });
    }
    return level;
  }

  async getProgress(userId: string) {
    const level = await this.getMyLevel(userId);
    const xpNeededForNext = this.calculateNextLevelRequirement(level.levelNumber);
    const progressPercentage = xpNeededForNext > 0 ? (level.experience / xpNeededForNext) * 100 : 100;
    
    return {
      currentLevel: level.levelNumber,
      currentXp: level.experience,
      xpNeededForNext,
      progressPercentage: Math.min(progressPercentage, 100),
    };
  }

  public calculateNextLevelRequirement(currentLevel: number): number {
    // Initial MVP formula based on user request
    if (currentLevel === 1) return 500;
    if (currentLevel === 2) return 1200;
    if (currentLevel === 3) return 2000;
    if (currentLevel === 4) return 3000;
    
    // Scalable progression for level 5 and beyond
    const baseRequirement = 3000;
    const growthFactor = 1.2;
    return Math.floor(baseRequirement * Math.pow(growthFactor, currentLevel - 4));
  }

  async addExperience(userId: string, xpAmount: number) {
    const level = await this.getMyLevel(userId);
    let newXp = level.experience + xpAmount;
    let currentLevel = level.levelNumber;
    let nextLevelXp = this.calculateNextLevelRequirement(currentLevel);

    let leveledUp = false;

    // Check for level ups
    while (newXp >= nextLevelXp) {
      newXp -= nextLevelXp;
      currentLevel++;
      nextLevelXp = this.calculateNextLevelRequirement(currentLevel);
      leveledUp = true;
    }

    const updatedLevel = await this.prisma.level.update({
      where: { userId },
      data: {
        experience: newXp,
        levelNumber: currentLevel,
        nextLevelXp,
      },
    });

    return { updatedLevel, leveledUp };
  }
}

