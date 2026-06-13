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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionController = void 0;
const common_1 = require("@nestjs/common");
const mission_service_1 = require("./mission.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
let MissionController = class MissionController {
    missionService;
    constructor(missionService) {
        this.missionService = missionService;
    }
    getTodaysMissions(req) {
        const userId = req.user.userId;
        return this.missionService.getTodaysMissions(userId);
    }
    getHistory(req, page = '1', limit = '20') {
        const userId = req.user.userId;
        return this.missionService.getMissionHistory(userId, parseInt(page, 10), parseInt(limit, 10));
    }
    getMissionById(req, missionId) {
        const userId = req.user.userId;
        return this.missionService.getMissionById(missionId, userId);
    }
};
exports.MissionController = MissionController;
__decorate([
    (0, common_1.Get)('today'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MissionController.prototype, "getTodaysMissions", null);
__decorate([
    (0, common_1.Get)('history'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], MissionController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], MissionController.prototype, "getMissionById", null);
exports.MissionController = MissionController = __decorate([
    (0, common_1.Controller)('v1/missions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [mission_service_1.MissionService])
], MissionController);
//# sourceMappingURL=mission.controller.js.map