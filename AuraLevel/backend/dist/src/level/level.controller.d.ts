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
        userId: string;
        levelNumber: number;
        experience: number;
        nextLevelXp: number;
        title: string | null;
    }>;
    getProgress(req: Request): Promise<{
        currentLevel: any;
        currentXp: any;
        xpNeededForNext: number;
        progressPercentage: number;
    }>;
}
