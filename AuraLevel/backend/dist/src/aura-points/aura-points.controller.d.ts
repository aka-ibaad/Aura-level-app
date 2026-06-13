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
        auraPointsId: string;
        delta: number;
        reason: string;
        referenceId: string | null;
    }[]>;
    addPoints(req: Request, data: {
        amount: number;
        source: string;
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
