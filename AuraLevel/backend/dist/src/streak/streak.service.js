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
exports.StreakService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let StreakService = class StreakService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMyStreak(userId) {
        let streak = await this.prisma.streak.findUnique({ where: { userId } });
        if (!streak) {
            streak = await this.prisma.streak.create({
                data: { userId, currentStreak: 0, longestStreak: 0 }
            });
        }
        return streak;
    }
    async recordActivity(userId) {
        const streak = await this.getMyStreak(userId);
        const now = new Date();
        if (!streak.lastCheckIn) {
            return this.prisma.streak.update({
                where: { userId },
                data: {
                    currentStreak: 1,
                    longestStreak: 1,
                    lastCheckIn: now,
                }
            });
        }
        const lastCheckIn = new Date(streak.lastCheckIn);
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfLastCheckIn = new Date(lastCheckIn.getFullYear(), lastCheckIn.getMonth(), lastCheckIn.getDate());
        const diffTime = Math.abs(startOfToday.getTime() - startOfLastCheckIn.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 0) {
            return streak;
        }
        else if (diffDays === 1) {
            const newStreak = streak.currentStreak + 1;
            return this.prisma.streak.update({
                where: { userId },
                data: {
                    currentStreak: newStreak,
                    longestStreak: Math.max(newStreak, streak.longestStreak),
                    lastCheckIn: now,
                }
            });
        }
        else {
            return this.prisma.streak.update({
                where: { userId },
                data: {
                    currentStreak: 1,
                    lastCheckIn: now,
                }
            });
        }
    }
};
exports.StreakService = StreakService;
exports.StreakService = StreakService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StreakService);
//# sourceMappingURL=streak.service.js.map