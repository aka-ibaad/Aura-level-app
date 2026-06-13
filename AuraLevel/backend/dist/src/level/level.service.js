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
        let level = await this.prisma.level.findUnique({ where: { userId } });
        if (!level) {
            level = await this.prisma.level.create({
                data: { userId, levelNumber: 1, experience: 0, nextLevelXp: this.calculateNextLevelRequirement(1) }
            });
        }
        return level;
    }
    async getProgress(userId) {
        const level = await this.getMyLevel(userId);
        const xpNeededForNext = this.calculateNextLevelRequirement(level.levelNumber);
        const progressPercentage = xpNeededForNext > 0 ? (level.experience / xpNeededForNext) * 100 : 100;
        return {
            currentLevel: level.levelNumber,
            currentXp: level.experience,
            xpNeededForNext,
            progressPercentage: Math.min(progressPercentage, 100),
        };
    }
    calculateNextLevelRequirement(currentLevel) {
        if (currentLevel === 1)
            return 500;
        if (currentLevel === 2)
            return 1200;
        if (currentLevel === 3)
            return 2000;
        if (currentLevel === 4)
            return 3000;
        const baseRequirement = 3000;
        const growthFactor = 1.2;
        return Math.floor(baseRequirement * Math.pow(growthFactor, currentLevel - 4));
    }
    async addExperience(userId, xpAmount) {
        const level = await this.getMyLevel(userId);
        let newXp = level.experience + xpAmount;
        let currentLevel = level.levelNumber;
        let nextLevelXp = this.calculateNextLevelRequirement(currentLevel);
        let leveledUp = false;
        while (newXp >= nextLevelXp) {
            newXp -= nextLevelXp;
            currentLevel++;
            nextLevelXp = this.calculateNextLevelRequirement(currentLevel);
            leveledUp = true;
        }
        const updatedLevel = await this.prisma.level.update({
            where: { userId },
            data: {
                experience: newXp,
                levelNumber: currentLevel,
                nextLevelXp,
            },
        });
        return { updatedLevel, leveledUp };
    }
};
exports.LevelService = LevelService;
exports.LevelService = LevelService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LevelService);
//# sourceMappingURL=level.service.js.map