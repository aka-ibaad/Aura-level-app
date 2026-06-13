import { PrismaService } from '../prisma/prisma.service';
import { MissionGenerationStrategy } from './mission-generation.strategy';
export declare class MissionGenerationService {
    private readonly prisma;
    private readonly strategy;
    private readonly logger;
    constructor(prisma: PrismaService, strategy: MissionGenerationStrategy);
    generateDailyMissionsForUser(userId: string): Promise<void>;
    expireOldMissions(): Promise<void>;
}
