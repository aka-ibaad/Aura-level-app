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
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_1 = require("@nestjs/jwt");
const auth_1 = require("firebase-admin/auth");
const app_1 = require("firebase-admin/app");
let AuthService = AuthService_1 = class AuthService {
    prisma;
    jwtService;
    logger = new common_1.Logger(AuthService_1.name);
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async login(firebaseToken) {
        try {
            const app = (0, app_1.getApps)()[0];
            const decoded = await (0, auth_1.getAuth)(app).verifyIdToken(firebaseToken);
            let user = await this.prisma.user.findUnique({
                where: { firebaseUid: decoded.uid },
            });
            if (!user) {
                user = await this.prisma.user.create({
                    data: {
                        firebaseUid: decoded.uid,
                        email: decoded.email || '',
                        username: `user_${decoded.uid.substring(0, 8)}`,
                        profile: { create: {} },
                        auraPoints: { create: {} },
                        level: { create: {} },
                        streak: { create: {} },
                    },
                });
            }
            const payload = { sub: user.id, email: user.email, role: user.role };
            return {
                access_token: await this.jwtService.signAsync(payload, { expiresIn: '1h' }),
                refresh_token: await this.jwtService.signAsync(payload, { expiresIn: '7d' }),
                user,
            };
        }
        catch (e) {
            this.logger.error(e);
            throw new common_1.UnauthorizedException('Invalid Firebase Token');
        }
    }
    async register(firebaseToken, username) {
        const app = (0, app_1.getApps)()[0];
        const decoded = await (0, auth_1.getAuth)(app).verifyIdToken(firebaseToken);
        const existingUser = await this.prisma.user.findUnique({ where: { firebaseUid: decoded.uid } });
        if (existingUser)
            throw new common_1.UnauthorizedException('User already exists');
        const user = await this.prisma.user.create({
            data: {
                firebaseUid: decoded.uid,
                email: decoded.email || '',
                username,
                profile: { create: {} },
                auraPoints: { create: {} },
                level: { create: {} },
                streak: { create: {} },
            },
        });
        const payload = { sub: user.id, email: user.email, role: user.role };
        return {
            access_token: await this.jwtService.signAsync(payload, { expiresIn: '1h' }),
            refresh_token: await this.jwtService.signAsync(payload, { expiresIn: '7d' }),
            user,
        };
    }
    async refresh(refreshToken) {
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken);
            const newPayload = { sub: payload.sub, email: payload.email, role: payload.role };
            return {
                access_token: await this.jwtService.signAsync(newPayload, { expiresIn: '1h' }),
                refresh_token: await this.jwtService.signAsync(newPayload, { expiresIn: '7d' }),
            };
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map