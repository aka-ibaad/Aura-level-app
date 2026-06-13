import { LevelService } from './level.service';
import type { Request } from 'express';
export declare class LevelController {
    private readonly levelService;
    constructor(levelService: LevelService);
    getMyLevel(req: Request): Promise<{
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
    getProgress(req: Request): Promise<{
        currentLevel: number;
        currentXp: number;
        xpNeededForNext: number;
        progressPercentage: number;
    }>;
}
