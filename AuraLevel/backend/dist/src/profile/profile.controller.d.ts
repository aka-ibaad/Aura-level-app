import { ProfileService } from './profile.service';
import { Prisma } from '@prisma/client';
import type { Request } from 'express';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    getProfile(username: string): Promise<{
        user: {
            username: string;
            role: import("@prisma/client").$Enums.UserRole;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        displayName: string | null;
        avatarUrl: string | null;
        coverUrl: string | null;
        bio: string | null;
        dateOfBirth: Date | null;
        gender: import("@prisma/client").$Enums.Gender | null;
        country: string | null;
        city: string | null;
        timezone: string | null;
        fitnessGoal: import("@prisma/client").$Enums.FitnessGoal | null;
        fitnessLevel: number | null;
        weightKg: number | null;
        heightCm: number | null;
        totalWorkouts: number | null;
        totalMinutes: number | null;
        userId: string;
    }>;
    updateProfile(req: Request, data: Prisma.ProfileUpdateInput): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        displayName: string | null;
        avatarUrl: string | null;
        coverUrl: string | null;
        bio: string | null;
        dateOfBirth: Date | null;
        gender: import("@prisma/client").$Enums.Gender | null;
        country: string | null;
        city: string | null;
        timezone: string | null;
        fitnessGoal: import("@prisma/client").$Enums.FitnessGoal | null;
        fitnessLevel: number | null;
        weightKg: number | null;
        heightCm: number | null;
        totalWorkouts: number | null;
        totalMinutes: number | null;
        userId: string;
    }>;
}
