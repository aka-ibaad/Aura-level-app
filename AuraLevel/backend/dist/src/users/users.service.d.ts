import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    getMe(firebaseUid: string): Promise<{
        profile: {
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
        } | null;
        auraPoints: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            userId: string;
            totalPoints: number;
            weeklyPoints: number;
            monthlyPoints: number;
            allTimePoints: number;
        } | null;
        level: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            userId: string;
            levelNumber: number;
            experience: number;
            nextLevelXp: number;
            title: string | null;
        } | null;
    } & {
        id: string;
        email: string;
        username: string;
        firebaseUid: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        isVerified: boolean;
        isBanned: boolean;
        lastSeenAt: Date | null;
    }>;
    updateMe(firebaseUid: string, data: {
        username?: string;
    }): Promise<{
        id: string;
        email: string;
        username: string;
        firebaseUid: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        isVerified: boolean;
        isBanned: boolean;
        lastSeenAt: Date | null;
    }>;
}
