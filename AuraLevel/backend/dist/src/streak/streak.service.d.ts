import { PrismaService } from '../prisma/prisma.service';
export declare class StreakService {
    private prisma;
    constructor(prisma: PrismaService);
    getMyStreak(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        currentStreak: number;
        longestStreak: number;
        lastCheckIn: Date | null;
        streakFreezes: number;
        userId: string;
    }>;
    recordActivity(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        currentStreak: number;
        longestStreak: number;
        lastCheckIn: Date | null;
        streakFreezes: number;
        userId: string;
    }>;
}
