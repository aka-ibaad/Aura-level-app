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
var FirebaseAuthGuard_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_1 = require("firebase-admin/app");
const auth_1 = require("firebase-admin/auth");
const prisma_service_1 = require("../../prisma/prisma.service");
let FirebaseAuthGuard = FirebaseAuthGuard_1 = class FirebaseAuthGuard {
    configService;
    prisma;
    logger = new common_1.Logger(FirebaseAuthGuard_1.name);
    firebaseApp = null;
    constructor(configService, prisma) {
        this.configService = configService;
        this.prisma = prisma;
        this.initFirebase();
    }
    initFirebase() {
        if ((0, app_1.getApps)().length === 0) {
            const projectId = this.configService.get('FIREBASE_PROJECT_ID');
            const clientEmail = this.configService.get('FIREBASE_CLIENT_EMAIL');
            const privateKey = this.configService
                .get('FIREBASE_PRIVATE_KEY')
                ?.replace(/\\n/g, '\n');
            if (projectId && clientEmail && privateKey) {
                this.firebaseApp = (0, app_1.initializeApp)({
                    credential: (0, app_1.cert)({
                        projectId,
                        clientEmail,
                        privateKey,
                    }),
                });
            }
            else {
                this.logger.warn('Firebase credentials not configured — auth guard will reject all requests');
            }
        }
        else {
            this.firebaseApp = (0, app_1.getApps)()[0];
        }
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Missing or invalid Authorization header');
        }
        const token = authHeader.split('Bearer ')[1];
        if (!token) {
            throw new common_1.UnauthorizedException('Token not provided');
        }
        if (!this.firebaseApp) {
            throw new common_1.UnauthorizedException('Firebase not configured');
        }
        try {
            const decodedToken = await (0, auth_1.getAuth)(this.firebaseApp).verifyIdToken(token);
            const user = await this.prisma.user.findUnique({
                where: { firebaseUid: decodedToken.uid },
                select: { id: true, role: true, email: true, firebaseUid: true },
            });
            if (!user) {
                throw new common_1.UnauthorizedException('User is not registered');
            }
            request.user = {
                sub: user.id,
                role: user.role,
                firebaseUid: user.firebaseUid,
                email: user.email || decodedToken.email,
                emailVerified: decodedToken.email_verified,
            };
            return true;
        }
        catch (error) {
            this.logger.error(`Token verification failed: ${error}`);
            throw new common_1.UnauthorizedException('Invalid or expired token');
        }
    }
};
exports.FirebaseAuthGuard = FirebaseAuthGuard;
exports.FirebaseAuthGuard = FirebaseAuthGuard = FirebaseAuthGuard_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        prisma_service_1.PrismaService])
], FirebaseAuthGuard);
//# sourceMappingURL=firebase-auth.guard.js.map