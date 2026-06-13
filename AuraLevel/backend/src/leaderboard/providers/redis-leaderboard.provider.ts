import { Injectable, Logger } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from './leaderboard-provider.interface';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class RedisLeaderboardProvider extends LeaderboardProvider {
  private readonly logger = new Logger(RedisLeaderboardProvider.name);

  constructor() {
    super();
    this.logger.warn('RedisLeaderboardProvider initialized as a stub. Implementation pending.');
  }

  async getTopUsers(
    type: LeaderboardType | string,
    scopeId: string | null,
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    this.logger.debug(`[Redis Stub] getTopUsers called for ${type} (scope: ${scopeId})`);
    return {
      entries: [],
      totalUsers: 0,
      period,
    };
  }

  async getUserRank(
    userId: string,
    type: LeaderboardType | string,
    scopeId: string | null,
    period: string,
  ): Promise<LeaderboardUser | null> {
    this.logger.debug(`[Redis Stub] getUserRank called for ${userId} in ${type} (scope: ${scopeId})`);
    return null;
  }
}
