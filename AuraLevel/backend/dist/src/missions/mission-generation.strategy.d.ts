import { MissionCategory, MissionDifficulty, FitnessGoal } from '@prisma/client';
export interface GeneratedMission {
    title: string;
    description: string;
    instructions?: string;
    category: MissionCategory;
    difficulty: MissionDifficulty;
    pointsReward: number;
    experienceReward: number;
    targetValue?: number;
    unit?: string;
    fitnessGoal?: FitnessGoal;
    isAiGenerated: boolean;
}
export declare abstract class MissionGenerationStrategy {
    abstract generateDailyMissions(userId: string, level: number, fitnessGoal?: FitnessGoal, currentStreak?: number): Promise<GeneratedMission[]>;
}
