"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockMissionGenerator = void 0;
const common_1 = require("@nestjs/common");
const mission_generation_strategy_1 = require("./mission-generation.strategy");
const client_1 = require("@prisma/client");
let MockMissionGenerator = class MockMissionGenerator extends mission_generation_strategy_1.MissionGenerationStrategy {
    missionTemplates = [
        {
            title: 'Morning Walk',
            description: 'Start your day with an energizing walk and rack up those steps.',
            instructions: 'Use a step-tracking app or fitness watch to log your steps.',
            category: client_1.MissionCategory.STEPS,
            difficulty: client_1.MissionDifficulty.EASY,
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
            category: client_1.MissionCategory.RUNNING,
            difficulty: client_1.MissionDifficulty.MEDIUM,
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
            category: client_1.MissionCategory.WORKOUT,
            difficulty: client_1.MissionDifficulty.MEDIUM,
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
            category: client_1.MissionCategory.WATER,
            difficulty: client_1.MissionDifficulty.EASY,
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
            category: client_1.MissionCategory.SLEEP,
            difficulty: client_1.MissionDifficulty.EASY,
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
            category: client_1.MissionCategory.STRETCHING,
            difficulty: client_1.MissionDifficulty.EASY,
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
            category: client_1.MissionCategory.MEDITATION,
            difficulty: client_1.MissionDifficulty.EASY,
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
            category: client_1.MissionCategory.RUNNING,
            difficulty: client_1.MissionDifficulty.HARD,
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
            category: client_1.MissionCategory.STEPS,
            difficulty: client_1.MissionDifficulty.MEDIUM,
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
            category: client_1.MissionCategory.WORKOUT,
            difficulty: client_1.MissionDifficulty.HARD,
            pointsReward: 200,
            experienceReward: 350,
            targetValue: 20,
            unit: 'minutes',
            isAiGenerated: false,
        },
    ];
    async generateDailyMissions(userId, level, fitnessGoal, currentStreak) {
        const difficultyFilter = this.getDifficultyForLevel(level);
        const easyMissions = this.missionTemplates.filter((m) => m.difficulty === client_1.MissionDifficulty.EASY);
        const levelMissions = this.missionTemplates.filter((m) => m.difficulty === difficultyFilter);
        const goalMissions = fitnessGoal
            ? this.missionTemplates.filter((m) => this.categoryMatchesGoal(m.category, fitnessGoal))
            : this.missionTemplates;
        const daily = [];
        daily.push(this.pickRandom(easyMissions));
        const levelPick = this.pickRandom(levelMissions.filter((m) => !daily.includes(m)));
        if (levelPick)
            daily.push(levelPick);
        const goalPick = this.pickRandom(goalMissions.filter((m) => !daily.includes(m)));
        if (goalPick)
            daily.push(goalPick);
        if (currentStreak && currentStreak > 0 && currentStreak % 7 === 0) {
            const eliteMissions = this.missionTemplates.filter((m) => m.difficulty === client_1.MissionDifficulty.HARD && !daily.includes(m));
            if (eliteMissions.length)
                daily.push(this.pickRandom(eliteMissions));
        }
        return daily.map((m) => ({
            ...m,
            pointsReward: Math.floor(m.pointsReward * this.getRewardMultiplier(level)),
            experienceReward: Math.floor(m.experienceReward * this.getRewardMultiplier(level)),
        }));
    }
    getDifficultyForLevel(level) {
        if (level <= 2)
            return client_1.MissionDifficulty.EASY;
        if (level <= 5)
            return client_1.MissionDifficulty.MEDIUM;
        if (level <= 9)
            return client_1.MissionDifficulty.HARD;
        return client_1.MissionDifficulty.ELITE;
    }
    getRewardMultiplier(level) {
        return 1 + level * 0.1;
    }
    categoryMatchesGoal(category, fitnessGoal) {
        const mapping = {
            WEIGHT_LOSS: [client_1.MissionCategory.STEPS, client_1.MissionCategory.RUNNING, client_1.MissionCategory.WORKOUT],
            MUSCLE_GAIN: [client_1.MissionCategory.WORKOUT],
            GENERAL_FITNESS: [client_1.MissionCategory.STEPS, client_1.MissionCategory.WORKOUT, client_1.MissionCategory.STRETCHING],
            RUNNING: [client_1.MissionCategory.RUNNING, client_1.MissionCategory.STEPS],
            STRENGTH_TRAINING: [client_1.MissionCategory.WORKOUT],
            FLEXIBILITY: [client_1.MissionCategory.STRETCHING, client_1.MissionCategory.MEDITATION],
            ENDURANCE: [client_1.MissionCategory.RUNNING, client_1.MissionCategory.STEPS, client_1.MissionCategory.WORKOUT],
        };
        return mapping[fitnessGoal]?.includes(category) ?? true;
    }
    pickRandom(arr) {
        if (!arr.length)
            return null;
        return arr[Math.floor(Math.random() * arr.length)];
    }
};
exports.MockMissionGenerator = MockMissionGenerator;
exports.MockMissionGenerator = MockMissionGenerator = __decorate([
    (0, common_1.Injectable)()
], MockMissionGenerator);
//# sourceMappingURL=mock-mission.generator.js.map