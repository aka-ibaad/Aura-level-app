import { Injectable, BadRequestException } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from '../providers/leaderboard-provider.interface';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class CountryRankingService {
  constructor(private readonly provider: LeaderboardProvider) {}

  async getCountryLeaderboard(
    countryCode: string,
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    if (!countryCode) throw new BadRequestException('Country code is required');
    return this.provider.getTopUsers(LeaderboardType.COUNTRY, countryCode, period, limit, offset, userId);
  }

  async getCountryRank(userId: string, countryCode: string, period: string): Promise<LeaderboardUser | null> {
    if (!countryCode) return null;
    return this.provider.getUserRank(userId, LeaderboardType.COUNTRY, countryCode, period);
  }
}
