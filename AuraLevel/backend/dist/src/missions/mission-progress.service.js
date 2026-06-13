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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionProgressService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const aura_points_service_1 = require("../aura-points/aura-points.service");
const level_service_1 = require("../level/level.service");
const streak_service_1 = require("../streak/streak.service");
const client_1 = require("@prisma/client");
let MissionProgressService = class MissionProgressService {
    prisma;
    auraPointsService;
    levelService;
    streakService;
    constructor(prisma, auraPointsService, levelService, streakService) {
        this.prisma = prisma;
        this.auraPointsService = auraPointsService;
        this.levelService = levelService;
        this.streakService = streakService;
    }
    async updateProgress(missionId, userId, currentValue) {
        const progress = await this.prisma.missionProgress.findUnique({
            where: { userId_missionId: { userId, missionId } },
            include: { mission: true },
        });
        if (!progress)
            throw new common_1.NotFoundException('Mission progress record not found');
        if (progress.status === client_1.MissionStatus.COMPLETED) {
            throw new common_1.BadRequestException('Mission is already completed');
        }
        if (progress.status === client_1.MissionStatus.EXPIRED) {
            throw new common_1.BadRequestException('Mission has expired');
        }
        const newValue = Math.max(progress.currentValue, currentValue);
        const targetValue = progress.mission.targetValue;
        const isCompleted = targetValue !== null && newValue >= targetValue;
        const newStatus = isCompleted
            ? client_1.MissionStatus.COMPLETED
            : client_1.MissionStatus.IN_PROGRESS;
        const updated = await this.prisma.missionProgress.update({
            where: { userId_missionId: { userId, missionId } },
            data: {
                currentValue: newValue,
                status: newStatus,
                completedAt: isCompleted ? new Date() : null,
            },
            include: { mission: true },
        });
        if (isCompleted) {
            await this.awardRewards(userId, updated.mission);
        }
        return updated;
    }
    async completeMission(missionId, userId) {
        const progress = await this.prisma.missionProgress.findUnique({
            where: { userId_missionId: { userId, missionId } },
            include: { mission: true },
        });
        if (!progress)
            throw new common_1.NotFoundException('Mission progress record not found');
        if (progress.status === client_1.MissionStatus.COMPLETED) {
            throw new common_1.BadRequestException('Mission is already completed');
        }
        if (progress.status === client_1.MissionStatus.EXPIRED) {
            throw new common_1.BadRequestException('Mission has expired');
        }
        const updated = await this.prisma.missionProgress.update({
            where: { userId_missionId: { userId, missionId } },
            data: {
                status: client_1.MissionStatus.COMPLETED,
                currentValue: progress.mission.targetValue ?? progress.currentValue,
                completedAt: new Date(),
            },
            include: { mission: true },
        });
        await this.awardRewards(userId, updated.mission);
        return updated;
    }
    async awardRewards(userId, mission) {
        await Promise.all([
            this.auraPointsService.addPoints(userId, mission.pointsReward, 'MISSION', `Completed mission: ${mission.title}`),
            this.levelService.addExperience(userId, mission.experienceReward),
            this.streakService.recordActivity(userId),
        ]);
    }
};
exports.MissionProgressService = MissionProgressService;
exports.MissionProgressService = MissionProgressService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        aura_points_service_1.AuraPointsService,
        level_service_1.LevelService,
        streak_service_1.StreakService])
], MissionProgressService);
//# sourceMappingURL=mission-progress.service.js.map