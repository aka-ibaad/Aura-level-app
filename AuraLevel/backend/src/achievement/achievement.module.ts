import { Module } from '@nestjs/common';
import { AchievementController } from './achievement.controller';
import { AchievementService } from './achievement.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuraPointsModule } from '../aura-points/aura-points.module';

@Module({
  imports: [PrismaModule, AuraPointsModule],
  controllers: [AchievementController],
  providers: [AchievementService],
  exports: [AchievementService],
})
export class AchievementModule {}
