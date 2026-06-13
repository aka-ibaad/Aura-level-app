import { PrismaService } from '../prisma/prisma.service';
import { AuraPointsService } from '../aura-points/aura-points.service';
import { LevelService } from '../level/level.service';
import { StreakService } from '../streak/streak.service';
export declare class MissionProgressService {
    private readonly prisma;
    private readonly auraPointsService;
    private readonly levelService;
    private readonly streakService;
    constructor(prisma: PrismaService, auraPointsService: AuraPointsService, levelService: LevelService, streakService: StreakService);
    updateProgress(missionId: string, userId: string, currentValue: number): Promise<{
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
    completeMission(missionId: string, userId: string): Promise<{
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
    private awardRewards;
}
