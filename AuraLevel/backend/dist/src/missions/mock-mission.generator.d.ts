import { MissionGenerationStrategy, GeneratedMission } from './mission-generation.strategy';
import { FitnessGoal } from '@prisma/client';
export declare class MockMissionGenerator extends MissionGenerationStrategy {
    private readonly missionTemplates;
    generateDailyMissions(userId: string, level: number, fitnessGoal?: FitnessGoal, currentStreak?: number): Promise<GeneratedMission[]>;
    private getDifficultyForLevel;
    private getRewardMultiplier;
    private categoryMatchesGoal;
    private pickRandom;
}
