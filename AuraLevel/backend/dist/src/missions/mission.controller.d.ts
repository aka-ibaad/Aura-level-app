import { MissionService } from './mission.service';
import type { Request } from 'express';
export declare class MissionController {
    private readonly missionService;
    constructor(missionService: MissionService);
    getTodaysMissions(req: Request): Promise<{
        progressId: string;
        missionId: string;
        title: string;
        description: string;
        instructions: string | null;
        category: import("@prisma/client").$Enums.MissionCategory;
        difficulty: import("@prisma/client").$Enums.MissionDifficulty;
        pointsReward: number;
        experienceReward: number;
        targetValue: number | null;
        currentValue: number;
        unit: string | null;
        status: import("@prisma/client").$Enums.MissionStatus;
        completedAt: Date | null;
        expiresAt: Date | null;
    }[]>;
    getHistory(req: Request, page?: string, limit?: string): Promise<{
        data: {
            progressId: string;
            missionId: string;
            title: string;
            category: import("@prisma/client").$Enums.MissionCategory;
            difficulty: import("@prisma/client").$Enums.MissionDifficulty;
            pointsReward: number;
            experienceReward: number;
            completedAt: Date | null;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getMissionById(req: Request, missionId: string): Promise<{
        userProgress: {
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
        };
        progress: {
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
        }[];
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
    }>;
}
