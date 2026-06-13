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
exports.LevelService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LevelService = class LevelService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMyLevel(userId) {
        const level = await this.prisma.level.findUnique({ where: { userId } });
        if (!level)
            throw new common_1.NotFoundException('Level record not found');
        return level;
    }
    async getProgress(userId) {
        const level = await this.getMyLevel(userId);
        const xpNeededForNext = level.nextLevelXp;
        const progressPercentage = xpNeededForNext > 0 ? (level.experience / xpNeededForNext) * 100 : 100;
        return {
            currentLevel: level.levelNumber,
            currentXp: level.experience,
            xpNeededForNext,
            progressPercentage: Math.min(progressPercentage, 100),
        };
    }
};
exports.LevelService = LevelService;
exports.LevelService = LevelService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LevelService);
//# sourceMappingURL=level.service.js.map