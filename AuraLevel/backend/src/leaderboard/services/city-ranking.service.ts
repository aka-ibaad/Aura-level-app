import { Injectable, BadRequestException } from '@nestjs/common';
import { LeaderboardProvider, LeaderboardResult, LeaderboardUser } from '../providers/leaderboard-provider.interface';
import { LeaderboardType } from '@prisma/client';

@Injectable()
export class CityRankingService {
  constructor(private readonly provider: LeaderboardProvider) {}

  async getCityLeaderboard(
    cityName: string,
    period: string,
    limit: number,
    offset: number,
    userId: string,
  ): Promise<LeaderboardResult> {
    if (!cityName) throw new BadRequestException('City name is required');
    return this.provider.getTopUsers(LeaderboardType.CITY, cityName, period, limit, offset, userId);
  }

  async getCityRank(userId: string, cityName: string, period: string): Promise<LeaderboardUser | null> {
    if (!cityName) return null;
    return this.provider.getUserRank(userId, LeaderboardType.CITY, cityName, period);
  }
}
