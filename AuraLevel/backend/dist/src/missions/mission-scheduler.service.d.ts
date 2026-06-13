import { PrismaService } from '../prisma/prisma.service';
import { MissionGenerationService } from './mission-generation.service';
export declare class MissionSchedulerService {
    private readonly prisma;
    private readonly generationService;
    private readonly logger;
    constructor(prisma: PrismaService, generationService: MissionGenerationService);
    handleMidnightRefresh(): Promise<void>;
}
