import { Injectable } from '@nestjs/common';
import { MissionGenerationStrategy, GeneratedMission } from './mission-generation.strategy';
import { MissionCategory, MissionDifficulty, FitnessGoal } from '@prisma/client';

@Injectable()
export class MockMissionGenerator extends MissionGenerationStrategy {
  private readonly missionTemplates: GeneratedMission[] = [
    {
      title: 'Morning Walk',
      description: 'Start your day with an energizing walk and rack up those steps.',
      instructions: 'Use a step-tracking app or fitness watch to log your steps.',
      category: MissionCategory.STEPS,
      difficulty: MissionDifficulty.EASY,
      pointsReward: 50,
      experienceReward: 100,
      targetValue: 7000,
      unit: 'steps',
      isAiGenerated: false,
    },
    {
      title: '5K Morning Run',
      description: 'Push your endurance with a 5km run before 10 AM.',
      instructions: 'Track your run with GPS. Distance must be completed in one session.',
      category: MissionCategory.RUNNING,
      difficulty: MissionDifficulty.MEDIUM,
      pointsReward: 150,
      experienceReward: 250,
      targetValue: 5,
      unit: 'km',
      isAiGenerated: false,
    },
    {
      title: 'Push-Up Challenge',
      description: 'Complete 30 push-ups to build upper body strength.',
      instructions: 'Perform all reps with proper form. Rest between sets is allowed.',
      category: MissionCategory.WORKOUT,
      difficulty: MissionDifficulty.MEDIUM,
      pointsReward: 80,
      experienceReward: 150,
      targetValue: 30,
      unit: 'reps',
      isAiGenerated: false,
    },
    {
      title: 'Hydration Goal',
      description: 'Stay hydrated by drinking 3 litres of water today.',
      instructions: 'Track water intake throughout the day using a water bottle tracker.',
      category: MissionCategory.WATER,
      difficulty: MissionDifficulty.EASY,
      pointsReward: 30,
      experienceReward: 60,
      targetValue: 3,
      unit: 'litres',
      isAiGenerated: false,
    },
    {
      title: 'Deep Sleep Night',
      description: 'Get 8 hours of quality sleep to allow maximum recovery.',
      instructions: 'Use a sleep tracker or phone sleep mode. Log when you wake up.',
      category: MissionCategory.SLEEP,
      difficulty: MissionDifficulty.EASY,
      pointsReward: 40,
      experienceReward: 80,
      targetValue: 8,
      unit: 'hours',
      isAiGenerated: false,
    },
    {
      title: 'Morning Stretch',
      description: 'Improve flexibility with a 15-minute stretching session.',
      instructions: 'Focus on major muscle groups. Hold each stretch for 20–30 seconds.',
      category: MissionCategory.STRETCHING,
      difficulty: MissionDifficulty.EASY,
      pointsReward: 35,
      experienceReward: 70,
      targetValue: 15,
      unit: 'minutes',
      isAiGenerated: false,
    },
    {
      title: 'Mindfulness Meditation',
      description: 'Calm your mind with a 10-minute guided meditation session.',
      instructions: 'Use an app like Calm or Headspace, or practice independently.',
      category: MissionCategory.MEDITATION,
      difficulty: MissionDifficulty.EASY,
      pointsReward: 30,
      experienceReward: 60,
      targetValue: 10,
      unit: 'minutes',
      isAiGenerated: false,
    },
    {
      title: 'Elite 10K Run',
      description: 'Conquer a 10km run for the dedicated warriors only.',
      instructions: 'Complete 10km in one continuous session. Track with GPS.',
      category: MissionCategory.RUNNING,
      difficulty: MissionDifficulty.HARD,
      pointsReward: 300,
      experienceReward: 500,
      targetValue: 10,
      unit: 'km',
      isAiGenerated: false,
    },
    {
      title: '10,000 Step Warrior',
      description: 'Hit the gold standard of 10,000 steps today.',
      instructions: 'Any steps count – walking, running, hiking. Stay active all day.',
      category: MissionCategory.STEPS,
      difficulty: MissionDifficulty.MEDIUM,
      pointsReward: 100,
      experienceReward: 200,
      targetValue: 10000,
      unit: 'steps',
      isAiGenerated: false,
    },
    {
      title: 'Full Body HIIT',
      description: 'Complete a 20-minute HIIT workout for maximum calorie burn.',
      instructions: 'Alternate between high-intensity and rest periods. No equipment needed.',
      category: MissionCategory.WORKOUT,
      difficulty: MissionDifficulty.HARD,
      pointsReward: 200,
      experienceReward: 350,
      targetValue: 20,
      unit: 'minutes',
      isAiGenerated: false,
    },
  ];

  async generateDailyMissions(
    userId: string,
    level: number,
    fitnessGoal?: FitnessGoal,
    currentStreak?: number,
  ): Promise<GeneratedMission[]> {
    // Scale difficulty based on level
    const difficultyFilter = this.getDifficultyForLevel(level);

    // Pick 3 varied missions per day: one easy, one medium, one based on goal/level
    const easyMissions = this.missionTemplates.filter(
      (m) => m.difficulty === MissionDifficulty.EASY,
    );
    const levelMissions = this.missionTemplates.filter(
      (m) => m.difficulty === difficultyFilter,
    );
    const goalMissions = fitnessGoal
      ? this.missionTemplates.filter((m) =>
          this.categoryMatchesGoal(m.category, fitnessGoal),
        )
      : this.missionTemplates;

    const daily: GeneratedMission[] = [];

    // Pick one easy mission
    const easyPick = this.pickRandom(easyMissions);
    if (easyPick) daily.push(easyPick);

    // Pick one level-appropriate mission (avoid duplicate)
    const levelPick = this.pickRandom(
      levelMissions.filter((m) => !daily.includes(m)),
    );
    if (levelPick) daily.push(levelPick);

    // Pick one goal-aligned mission (avoid duplicates)
    const goalPick = this.pickRandom(
      goalMissions.filter((m) => !daily.includes(m)),
    );
    if (goalPick) daily.push(goalPick);

    // Bonus: streak milestone mission
    if (currentStreak && currentStreak > 0 && currentStreak % 7 === 0) {
      const eliteMissions = this.missionTemplates.filter(
        (m) => m.difficulty === MissionDifficulty.HARD && !daily.includes(m),
      );
      const elitePick = this.pickRandom(eliteMissions);
      if (elitePick) daily.push(elitePick);
    }

    // Apply reward scaling based on level
    return daily.map((m) => ({
      ...m,
      pointsReward: Math.floor(m.pointsReward * this.getRewardMultiplier(level)),
      experienceReward: Math.floor(m.experienceReward * this.getRewardMultiplier(level)),
    }));
  }

  private getDifficultyForLevel(level: number): MissionDifficulty {
    if (level <= 2) return MissionDifficulty.EASY;
    if (level <= 5) return MissionDifficulty.MEDIUM;
    if (level <= 9) return MissionDifficulty.HARD;
    return MissionDifficulty.ELITE;
  }

  private getRewardMultiplier(level: number): number {
    // Reward scale: level 1 = 1x, level 5 = 1.5x, level 10 = 2x
    return 1 + level * 0.1;
  }

  private categoryMatchesGoal(
    category: MissionCategory,
    fitnessGoal: FitnessGoal,
  ): boolean {
    const mapping: Record<FitnessGoal, MissionCategory[]> = {
      WEIGHT_LOSS: [MissionCategory.STEPS, MissionCategory.RUNNING, MissionCategory.WORKOUT],
      MUSCLE_GAIN: [MissionCategory.WORKOUT],
      GENERAL_FITNESS: [MissionCategory.STEPS, MissionCategory.WORKOUT, MissionCategory.STRETCHING],
      RUNNING: [MissionCategory.RUNNING, MissionCategory.STEPS],
      STRENGTH_TRAINING: [MissionCategory.WORKOUT],
      FLEXIBILITY: [MissionCategory.STRETCHING, MissionCategory.MEDITATION],
      ENDURANCE: [MissionCategory.RUNNING, MissionCategory.STEPS, MissionCategory.WORKOUT],
    };
    return mapping[fitnessGoal]?.includes(category) ?? true;
  }

  private pickRandom<T>(arr: T[]): T | null {
    if (!arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }
}
