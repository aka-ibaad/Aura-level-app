import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from './config/config.module';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { ProfileModule } from './profile/profile.module';
import { MissionsModule } from './missions/missions.module';
import { AuraPointsModule } from './aura-points/aura-points.module';
import { LevelModule } from './level/level.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { StreakModule } from './streak/streak.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    ScheduleModule.forRoot(),
    AuthModule,
    UsersModule,
    ProfileModule,
    MissionsModule,
    AuraPointsModule,
    LevelModule,
    LeaderboardModule,
    StreakModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
