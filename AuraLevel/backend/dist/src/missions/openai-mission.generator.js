"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var FutureOpenAIMissionGenerator_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FutureOpenAIMissionGenerator = void 0;
const common_1 = require("@nestjs/common");
const mission_generation_strategy_1 = require("./mission-generation.strategy");
let FutureOpenAIMissionGenerator = FutureOpenAIMissionGenerator_1 = class FutureOpenAIMissionGenerator extends mission_generation_strategy_1.MissionGenerationStrategy {
    logger = new common_1.Logger(FutureOpenAIMissionGenerator_1.name);
    async generateDailyMissions(userId, level, fitnessGoal, currentStreak) {
        this.logger.warn(`FutureOpenAIMissionGenerator is a stub. OpenAI integration not yet configured.`);
        return [];
    }
};
exports.FutureOpenAIMissionGenerator = FutureOpenAIMissionGenerator;
exports.FutureOpenAIMissionGenerator = FutureOpenAIMissionGenerator = FutureOpenAIMissionGenerator_1 = __decorate([
    (0, common_1.Injectable)()
], FutureOpenAIMissionGenerator);
//# sourceMappingURL=openai-mission.generator.js.map