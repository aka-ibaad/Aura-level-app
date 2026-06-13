import { Injectable } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from '../providers/leaderboard-provider.interface';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class RankingService {
  constructor(protected readonly provider: LeaderboardProvider) {}

  async getGlobalLeaderboard(
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    return this.provider.getTopUsers(LeaderboardType.GLOBAL, null, period, limit, offset, userId);
  }

  async getGlobalRank(userId: string, period: string): Promise<LeaderboardUser | null> {
    return this.provider.getUserRank(userId, LeaderboardType.GLOBAL, null, period);
  }
}
