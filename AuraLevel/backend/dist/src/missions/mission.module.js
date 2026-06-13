"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const mission_service_1 = require("./mission.service");
const mission_controller_1 = require("./mission.controller");
const mission_progress_service_1 = require("./mission-progress.service");
const mission_progress_controller_1 = require("./mission-progress.controller");
const mission_scheduler_service_1 = require("./mission-scheduler.service");
const mission_generation_service_1 = require("./mission-generation.service");
const mission_generation_strategy_1 = require("./mission-generation.strategy");
const mock_mission_generator_1 = require("./mock-mission.generator");
const openai_mission_generator_1 = require("./openai-mission.generator");
const aura_points_module_1 = require("../aura-points/aura-points.module");
const level_module_1 = require("../level/level.module");
const streak_module_1 = require("../streak/streak.module");
let MissionModule = class MissionModule {
};
exports.MissionModule = MissionModule;
exports.MissionModule = MissionModule = __decorate([
    (0, common_1.Module)({
        imports: [aura_points_module_1.AuraPointsModule, level_module_1.LevelModule, streak_module_1.StreakModule],
        providers: [
            prisma_service_1.PrismaService,
            mission_service_1.MissionService,
            mission_progress_service_1.MissionProgressService,
            mission_scheduler_service_1.MissionSchedulerService,
            mission_generation_service_1.MissionGenerationService,
            mock_mission_generator_1.MockMissionGenerator,
            openai_mission_generator_1.FutureOpenAIMissionGenerator,
            {
                provide: mission_generation_strategy_1.MissionGenerationStrategy,
                useClass: mock_mission_generator_1.MockMissionGenerator,
            },
        ],
        controllers: [mission_controller_1.MissionController, mission_progress_controller_1.MissionProgressController],
        exports: [mission_service_1.MissionService, mission_progress_service_1.MissionProgressService],
    })
], MissionModule);
//# sourceMappingURL=mission.module.js.map