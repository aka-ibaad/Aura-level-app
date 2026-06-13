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
exports.MissionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let MissionService = class MissionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getTodaysMissions(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const progress = await this.prisma.missionProgress.findMany({
            where: {
                userId,
                createdAt: { gte: today },
                status: { not: client_1.MissionStatus.EXPIRED },
            },
            include: {
                mission: true,
            },
            orderBy: { createdAt: 'asc' },
        });
        return progress.map((p) => ({
            progressId: p.id,
            missionId: p.missionId,
            title: p.mission.title,
            description: p.mission.description,
            instructions: p.mission.instructions,
            category: p.mission.category,
            difficulty: p.mission.difficulty,
            pointsReward: p.mission.pointsReward,
            experienceReward: p.mission.experienceReward,
            targetValue: p.mission.targetValue,
            currentValue: p.currentValue,
            unit: p.mission.unit,
            status: p.status,
            completedAt: p.completedAt,
            expiresAt: p.mission.expiresAt,
        }));
    }
    async getMissionHistory(userId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
            this.prisma.missionProgress.findMany({
                where: {
                    userId,
                    status: client_1.MissionStatus.COMPLETED,
                },
                include: { mission: true },
                orderBy: { completedAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.missionProgress.count({
                where: { userId, status: client_1.MissionStatus.COMPLETED },
            }),
        ]);
        return {
            data: items.map((p) => ({
                progressId: p.id,
                missionId: p.missionId,
                title: p.mission.title,
                category: p.mission.category,
                difficulty: p.mission.difficulty,
                pointsReward: p.mission.pointsReward,
                experienceReward: p.mission.experienceReward,
                completedAt: p.completedAt,
            })),
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async getMissionById(missionId, userId) {
        const mission = await this.prisma.mission.findUnique({
            where: { id: missionId },
            include: {
                progress: {
                    where: { userId },
                    take: 1,
                },
            },
        });
        if (!mission)
            throw new common_1.NotFoundException('Mission not found');
        const progress = mission.progress[0] ?? null;
        return { ...mission, userProgress: progress };
    }
};
exports.MissionService = MissionService;
exports.MissionService = MissionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MissionService);
//# sourceMappingURL=mission.service.js.map