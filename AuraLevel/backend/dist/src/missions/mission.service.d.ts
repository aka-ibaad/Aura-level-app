import { PrismaService } from '../prisma/prisma.service';
export declare class MissionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getTodaysMissions(userId: string): Promise<{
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
    getMissionHistory(userId: string, page?: number, limit?: number): Promise<{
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
    getMissionById(missionId: string, userId: string): Promise<{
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
        fitnessGoal: import("@prisma/client").$Enums.FitnessGoal | null;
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
        iconUrl: string | null;
        expiresAt: Date | null;
    }>;
}
