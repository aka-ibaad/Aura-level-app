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
        userId: string;
        auraPointsId: string;
        amount: number;
        transactionType: import("@prisma/client").$Enums.TransactionType;
        source: string;
        description: string | null;
        referenceId: string | null;
    }[]>;
    addPoints(userId: string, amount: number, source: string, description?: string): Promise<{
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
    deductPoints(userId: string, amount: number, source: string, description?: string): Promise<{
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
