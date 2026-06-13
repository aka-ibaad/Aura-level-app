import { MissionGenerationStrategy, GeneratedMission } from './mission-generation.strategy';
import { FitnessGoal } from '@prisma/client';
export declare class FutureOpenAIMissionGenerator extends MissionGenerationStrategy {
    private readonly logger;
    generateDailyMissions(userId: string, level: number, fitnessGoal?: FitnessGoal, currentStreak?: number): Promise<GeneratedMission[]>;
}
