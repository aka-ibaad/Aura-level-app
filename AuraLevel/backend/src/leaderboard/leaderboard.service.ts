import { Injectable } from '@nestjs/common';
import { RankingService } from './services/ranking.service';
import { FriendRankingService } from './services/friend-ranking.service';
import { CountryRankingService } from './services/country-ranking.service';
import { CityRankingService } from './services/city-ranking.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LeaderboardService {
  constructor(
    private readonly rankingService: RankingService,
    private readonly friendRankingService: FriendRankingService,
    private readonly countryRankingService: CountryRankingService,
    private readonly cityRankingService: CityRankingService,
    private readonly prisma: PrismaService,
  ) {}

  async getMyRanks(userId: string, period: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    const [globalRank, friendRank, countryRank, cityRank] = await Promise.all([
      this.rankingService.getGlobalRank(userId, period),
      this.friendRankingService.getFriendRank(userId, period),
      user?.profile?.country ? this.countryRankingService.getCountryRank(userId, user.profile.country, period) : null,
      user?.profile?.city ? this.cityRankingService.getCityRank(userId, user.profile.city, period) : null,
    ]);

    return {
      period,
      global: globalRank,
      friends: friendRank,
      country: countryRank,
      city: cityRank,
    };
  }
}
