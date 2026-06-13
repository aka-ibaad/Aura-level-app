import { MissionProgressService } from './mission-progress.service';
import type { Request } from 'express';
export declare class MissionProgressController {
    private readonly missionProgressService;
    constructor(missionProgressService: MissionProgressService);
    updateProgress(req: Request, missionId: string, body: {
        currentValue: number;
    }): Promise<{
        mission: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            title: string;
            description: string;
            instructions: string | null;
            difficulty: import("@prisma/client").$Enums.MissionDifficulty;
            category: import("@prisma/client").$Enums.MissionCategory;
            pointsReward: number;
            experienceReward: number;
            targetValue: number | null;
            unit: string | null;
            isActive: boolean;
            isAiGenerated: boolean;
            fitnessGoal: import("@prisma/client").$Enums.FitnessGoal | null;
            iconUrl: string | null;
            expiresAt: Date | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        userId: string;
        missionId: string;
        status: import("@prisma/client").$Enums.MissionStatus;
        currentValue: number;
        completedAt: Date | null;
        dueDate: Date | null;
    }>;
    completeMission(req: Request, missionId: string): Promise<{
        mission: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            title: string;
            description: string;
            instructions: string | null;
            difficulty: import("@prisma/client").$Enums.MissionDifficulty;
            category: import("@prisma/client").$Enums.MissionCategory;
            pointsReward: number;
            experienceReward: number;
            targetValue: number | null;
            unit: string | null;
            isActive: boolean;
            isAiGenerated: boolean;
            fitnessGoal: import("@prisma/client").$Enums.FitnessGoal | null;
            iconUrl: string | null;
            expiresAt: Date | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        userId: string;
        missionId: string;
        status: import("@prisma/client").$Enums.MissionStatus;
        currentValue: number;
        completedAt: Date | null;
        dueDate: Date | null;
    }>;
}
