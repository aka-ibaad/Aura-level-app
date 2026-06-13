import { Module } from '@nestjs/common';
import { LeaderboardController } from './leaderboard.controller';
import { LeaderboardService } from './leaderboard.service';
import { RankingService } from './services/ranking.service';
import { FriendRankingService } from './services/friend-ranking.service';
import { CountryRankingService } from './services/country-ranking.service';
import { CityRankingService } from './services/city-ranking.service';
import { LeaderboardProvider } from './providers/leaderboard-provider.interface';
import { PrismaLeaderboardProvider } from './providers/prisma-leaderboard.provider';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [LeaderboardController],
  providers: [
    LeaderboardService,
    RankingService,
    FriendRankingService,
    CountryRankingService,
    CityRankingService,
    PrismaLeaderboardProvider,
    {
      provide: LeaderboardProvider,
      useClass: PrismaLeaderboardProvider,
    },
  ],
  exports: [LeaderboardService],
})
export class LeaderboardModule {}
