import { PrismaService } from '../prisma/prisma.service';
export declare class AuraPointsService {
    private prisma;
    constructor(prisma: PrismaService);
    getMyPoints(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        totalPoints: number;
        weeklyPoints: number;
        monthlyPoints: number;
        allTimePoints: number;
        userId: string;
    }>;
    getHistory(userId: string): Promise<{
        id: string;
        createdAt: Date;
        auraPointsId: string;
        delta: number;
        reason: string;
        referenceId: string | null;
    }[]>;
    addPoints(userId: string, amount: number, source: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        totalPoints: number;
        weeklyPoints: number;
        monthlyPoints: number;
        allTimePoints: number;
        userId: string;
    }>;
}
