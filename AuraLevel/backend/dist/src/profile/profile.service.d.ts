import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class ProfileService {
    private prisma;
    constructor(prisma: PrismaService);
    getProfileByUsername(username: string): Promise<{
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
    updateProfile(userId: string, data: Prisma.ProfileUpdateInput): Promise<{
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
