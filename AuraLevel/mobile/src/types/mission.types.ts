// Shared mission types for the mobile app
export type MissionCategory =
  | 'STEPS'
  | 'RUNNING'
  | 'WORKOUT'
  | 'WATER'
  | 'SLEEP'
  | 'STRETCHING'
  | 'MEDITATION';

export type MissionDifficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'ELITE';

export type MissionStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED';

export interface DailyMission {
  progressId: string;
  missionId: string;
  title: string;
  description: string;
  instructions?: string;
  category: MissionCategory;
  difficulty: MissionDifficulty;
  pointsReward: number;
  experienceReward: number;
  targetValue?: number;
  currentValue: number;
  unit?: string;
  status: MissionStatus;
  completedAt?: string;
  expiresAt?: string;
}
