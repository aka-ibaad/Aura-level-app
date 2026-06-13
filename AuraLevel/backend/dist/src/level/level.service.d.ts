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
        userId: string;
        levelNumber: number;
        experience: number;
        nextLevelXp: number;
        title: string | null;
    }>;
    getProgress(userId: string): Promise<{
        currentLevel: any;
        currentXp: any;
        xpNeededForNext: number;
        progressPercentage: number;
    }>;
}
