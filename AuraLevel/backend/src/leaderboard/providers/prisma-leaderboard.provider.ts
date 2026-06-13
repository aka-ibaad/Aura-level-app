import { Injectable, Logger } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from './leaderboard-provider.interface';
import { PrismaService } from '../../prisma/prisma.service';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class PrismaLeaderboardProvider extends LeaderboardProvider {
  private readonly logger = new Logger(PrismaLeaderboardProvider.name);

  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async getTopUsers(
    type: LeaderboardType | string,
    scopeId: string | null,
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    const whereClause = await this.buildWhereClause(type as LeaderboardType, scopeId, userId);

    const [users, totalUsers] = await Promise.all([
      this.prisma.user.findMany({
        where: whereClause,
        include: {
          profile: true,
          auraPoints: true,
          level: true,
        },
        orderBy: [
          { auraPoints: { totalPoints: 'desc' } },
          { level: { experience: 'desc' } },
          { createdAt: 'asc' },
        ],
        skip: offset,
        take: limit,
      }),
      this.prisma.user.count({ where: whereClause }),
    ]);

    // Format the results
    const entries: LeaderboardUser[] = users.map((user, index) => {
      // Dynamic rank based on offset + index + 1
      const rank = offset + index + 1;
      
      return {
        userId: user.id,
        username: user.username,
        displayName: user.profile?.displayName ?? null,
        avatarUrl: user.profile?.avatarUrl ?? null,
        country: user.profile?.country ?? null,
        city: user.profile?.city ?? null,
        points: user.auraPoints?.totalPoints ?? 0,
        experience: user.level?.experience ?? 0,
        rank: rank,
        previousRank: null, // Dynamic calculations don't track previous rank easily without snapshots
      };
    });

    return {
      entries,
      totalUsers,
      period,
    };
  }

  async getUserRank(
    userId: string,
    type: LeaderboardType | string,
    scopeId: string | null,
    period: string,
  ): Promise<LeaderboardUser | null> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        auraPoints: true,
        level: true,
      },
    });

    if (!user) return null;

    const points = user.auraPoints?.totalPoints ?? 0;
    const experience = user.level?.experience ?? 0;

    const whereClause = await this.buildWhereClause(type as LeaderboardType, scopeId, userId);

    // Calculate rank by counting users with more points, or same points but more xp, or same points and xp but older
    const higherRankCount = await this.prisma.user.count({
      where: {
        ...whereClause,
        OR: [
          { auraPoints: { totalPoints: { gt: points } } },
          {
            auraPoints: { totalPoints: points },
            level: { experience: { gt: experience } },
          },
          {
            auraPoints: { totalPoints: points },
            level: { experience: experience },
            createdAt: { lt: user.createdAt },
          },
        ],
      },
    });

    return {
      userId: user.id,
      username: user.username,
      displayName: user.profile?.displayName ?? null,
      avatarUrl: user.profile?.avatarUrl ?? null,
      country: user.profile?.country ?? null,
      city: user.profile?.city ?? null,
      points: points,
      experience: experience,
      rank: higherRankCount + 1,
      previousRank: null,
    };
  }

  private async buildWhereClause(type: LeaderboardType, scopeId: string | null, currentUserId: string): Promise<any> {
    const baseWhere: any = { isBanned: false, deletedAt: null };

    switch (type) {
      case LeaderboardType.COUNTRY:
        if (scopeId) {
          baseWhere.profile = { country: scopeId };
        }
        break;
      case LeaderboardType.CITY:
        if (scopeId) {
          baseWhere.profile = { city: scopeId };
        }
        break;
      case LeaderboardType.FRIENDS:
        // Get friends/following
        const follows = await this.prisma.follow.findMany({
          where: { followerId: currentUserId },
          select: { followingId: true },
        });
        const friendIds = follows.map((f) => f.followingId);
        // Include self in friend leaderboard
        friendIds.push(currentUserId);
        baseWhere.id = { in: friendIds };
        break;
      case LeaderboardType.GLOBAL:
      default:
        // No additional filters
        break;
    }

    return baseWhere;
  }
}
