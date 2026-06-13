"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MissionGenerationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionGenerationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const mission_generation_strategy_1 = require("./mission-generation.strategy");
const client_1 = require("@prisma/client");
let MissionGenerationService = MissionGenerationService_1 = class MissionGenerationService {
    prisma;
    strategy;
    logger = new common_1.Logger(MissionGenerationService_1.name);
    constructor(prisma, strategy) {
        this.prisma = prisma;
        this.strategy = strategy;
    }
    async generateDailyMissionsForUser(userId) {
        this.logger.log(`Generating daily missions for user ${userId}`);
        const [level, streak, profile] = await Promise.all([
            this.prisma.level.findUnique({ where: { userId } }),
            this.prisma.streak.findUnique({ where: { userId } }),
            this.prisma.user.findUnique({ where: { id: userId }, select: { fitnessGoal: true } }),
        ]);
        const levelNumber = level?.levelNumber ?? 1;
        const currentStreak = streak?.currentStreak ?? 0;
        const fitnessGoal = profile?.fitnessGoal ?? undefined;
        const missions = await this.strategy.generateDailyMissions(userId, levelNumber, fitnessGoal, currentStreak);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        for (const mission of missions) {
            const created = await this.prisma.mission.create({
                data: {
                    title: mission.title,
                    description: mission.description,
                    instructions: mission.instructions,
                    category: mission.category,
                    difficulty: mission.difficulty,
                    pointsReward: mission.pointsReward,
                    experienceReward: mission.experienceReward,
                    targetValue: mission.targetValue,
                    unit: mission.unit,
                    fitnessGoal: mission.fitnessGoal ?? null,
                    isAiGenerated: mission.isAiGenerated,
                    isActive: true,
                    expiresAt: tomorrow,
                },
            });
            await this.prisma.missionProgress.upsert({
                where: { userId_missionId: { userId, missionId: created.id } },
                update: {},
                create: {
                    userId,
                    missionId: created.id,
                    status: client_1.MissionStatus.PENDING,
                    currentValue: 0,
                    dueDate: tomorrow,
                },
            });
        }
        this.logger.log(`Created ${missions.length} daily missions for user ${userId}`);
    }
    async expireOldMissions() {
        const now = new Date();
        const { count } = await this.prisma.mission.updateMany({
            where: {
                isActive: true,
                expiresAt: { lte: now },
            },
            data: { isActive: false },
        });
        await this.prisma.missionProgress.updateMany({
            where: {
                status: { in: [client_1.MissionStatus.PENDING, client_1.MissionStatus.IN_PROGRESS] },
                mission: { expiresAt: { lte: now } },
            },
            data: { status: client_1.MissionStatus.EXPIRED },
        });
        this.logger.log(`Expired ${count} old missions`);
    }
};
exports.MissionGenerationService = MissionGenerationService;
exports.MissionGenerationService = MissionGenerationService = MissionGenerationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mission_generation_strategy_1.MissionGenerationStrategy])
], MissionGenerationService);
//# sourceMappingURL=mission-generation.service.js.map