import { AuraPointsService } from './aura-points.service';
import type { Request } from 'express';
export declare class AuraPointsController {
    private readonly auraPointsService;
    constructor(auraPointsService: AuraPointsService);
    getMyPoints(req: Request): Promise<{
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
    getHistory(req: Request): Promise<{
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
    addPoints(req: Request, data: {
        amount: number;
        source: string;
        description?: string;
    }): Promise<{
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
    deductPoints(req: Request, data: {
        amount: number;
        source: string;
        description?: string;
    }): Promise<{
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
