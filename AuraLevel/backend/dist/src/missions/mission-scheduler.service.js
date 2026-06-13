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
var MissionSchedulerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionSchedulerService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../prisma/prisma.service");
const mission_generation_service_1 = require("./mission-generation.service");
let MissionSchedulerService = MissionSchedulerService_1 = class MissionSchedulerService {
    prisma;
    generationService;
    logger = new common_1.Logger(MissionSchedulerService_1.name);
    constructor(prisma, generationService) {
        this.prisma = prisma;
        this.generationService = generationService;
    }
    async handleMidnightRefresh() {
        this.logger.log('⏰ Midnight mission refresh started');
        await this.generationService.expireOldMissions();
        const users = await this.prisma.user.findMany({
            where: { isBanned: false, deletedAt: null },
            select: { id: true },
        });
        this.logger.log(`Generating missions for ${users.length} users...`);
        for (const user of users) {
            try {
                await this.generationService.generateDailyMissionsForUser(user.id);
            }
            catch (err) {
                this.logger.error(`Failed to generate missions for user ${user.id}: ${err.message}`);
            }
        }
        this.logger.log('✅ Midnight mission refresh complete');
    }
};
exports.MissionSchedulerService = MissionSchedulerService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_MIDNIGHT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MissionSchedulerService.prototype, "handleMidnightRefresh", null);
exports.MissionSchedulerService = MissionSchedulerService = MissionSchedulerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mission_generation_service_1.MissionGenerationService])
], MissionSchedulerService);
//# sourceMappingURL=mission-scheduler.service.js.map