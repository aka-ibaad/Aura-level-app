import { Controller, Get, Query, UseGuards, Req, BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { LeaderboardService } from './leaderboard.service';
import { RankingService } from './services/ranking.service';
import { FriendRankingService } from './services/friend-ranking.service';
import { CountryRankingService } from './services/country-ranking.service';
import { CityRankingService } from './services/city-ranking.service';
import type { Request } from 'express';

@Controller('v1/leaderboards')
@UseGuards(JwtAuthGuard)
export class LeaderboardController {
  constructor(
    private readonly leaderboardService: LeaderboardService,
    private readonly rankingService: RankingService,
    private readonly friendRankingService: FriendRankingService,
    private readonly countryRankingService: CountryRankingService,
    private readonly cityRankingService: CityRankingService,
  ) {}

  @Get('global')
  getGlobalLeaderboard(
    @Req() req: Request,
    @Query('period') period = 'all-time',
    @Query('page') page = '1',
    @Query('limit') limit = '50',
  ) {
    const userId = (req as any).user.userId;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    return this.rankingService.getGlobalLeaderboard(period, parseInt(limit, 10), offset, userId);
  }

  @Get('friends')
  getFriendsLeaderboard(
    @Req() req: Request,
    @Query('period') period = 'all-time',
    @Query('page') page = '1',
    @Query('limit') limit = '50',
  ) {
    const userId = (req as any).user.userId;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    return this.friendRankingService.getFriendLeaderboard(period, parseInt(limit, 10), offset, userId);
  }

  @Get('country')
  getCountryLeaderboard(
    @Req() req: Request,
    @Query('country') country: string,
    @Query('period') period = 'all-time',
    @Query('page') page = '1',
    @Query('limit') limit = '50',
  ) {
    if (!country) throw new BadRequestException('Country is required');
    const userId = (req as any).user.userId;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    return this.countryRankingService.getCountryLeaderboard(country, period, parseInt(limit, 10), offset, userId);
  }

  @Get('city')
  getCityLeaderboard(
    @Req() req: Request,
    @Query('city') city: string,
    @Query('period') period = 'all-time',
    @Query('page') page = '1',
    @Query('limit') limit = '50',
  ) {
    if (!city) throw new BadRequestException('City is required');
    const userId = (req as any).user.userId;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    return this.cityRankingService.getCityLeaderboard(city, period, parseInt(limit, 10), offset, userId);
  }

  @Get('me')
  getMyRanks(
    @Req() req: Request,
    @Query('period') period = 'all-time',
  ) {
    const userId = (req as any).user.userId;
    return this.leaderboardService.getMyRanks(userId, period);
  }
}
