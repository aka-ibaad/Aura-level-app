"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuraPointsModule = void 0;
const common_1 = require("@nestjs/common");
const aura_points_controller_1 = require("./aura-points.controller");
const aura_points_service_1 = require("./aura-points.service");
const prisma_module_1 = require("../prisma/prisma.module");
let AuraPointsModule = class AuraPointsModule {
};
exports.AuraPointsModule = AuraPointsModule;
exports.AuraPointsModule = AuraPointsModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [aura_points_controller_1.AuraPointsController],
        providers: [aura_points_service_1.AuraPointsService],
        exports: [aura_points_service_1.AuraPointsService],
    })
], AuraPointsModule);
//# sourceMappingURL=aura-points.module.js.map