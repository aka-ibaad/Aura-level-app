import { StreakService } from './streak.service';
import type { Request } from 'express';
export declare class StreakController {
    private readonly streakService;
    constructor(streakService: StreakService);
    getMyStreak(req: Request): Promise<{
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
