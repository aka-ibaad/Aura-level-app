import { PrismaService } from '../prisma/prisma.service';
export declare class LevelService {
    private prisma;
    constructor(prisma: PrismaService);
    getMyLevel(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        levelNumber: number;
        experience: number;
        nextLevelXp: number;
        title: string | null;
        userId: string;
    }>;
    getProgress(userId: string): Promise<{
        currentLevel: number;
        currentXp: number;
        xpNeededForNext: number;
        progressPercentage: number;
    }>;
    calculateNextLevelRequirement(currentLevel: number): number;
    addExperience(userId: string, xpAmount: number): Promise<{
        updatedLevel: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            levelNumber: number;
            experience: number;
            nextLevelXp: number;
            title: string | null;
            userId: string;
        };
        leveledUp: boolean;
    }>;
}
