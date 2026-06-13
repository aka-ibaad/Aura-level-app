import { Injectable } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from '../providers/leaderboard-provider.interface';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class FriendRankingService {
  constructor(private readonly provider: LeaderboardProvider) {}

  async getFriendLeaderboard(
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    return this.provider.getTopUsers(LeaderboardType.FRIENDS, null, period, limit, offset, userId);
  }

  async getFriendRank(userId: string, period: string): Promise<LeaderboardUser | null> {
    return this.provider.getUserRank(userId, LeaderboardType.FRIENDS, null, period);
  }
}
