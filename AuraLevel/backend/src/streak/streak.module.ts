import { Module } from '@nestjs/common';
import { StreakController } from './streak.controller';
import { StreakService } from './streak.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuraPointsModule } from '../aura-points/aura-points.module';

@Module({
  imports: [PrismaModule, AuraPointsModule],
  controllers: [StreakController],
  providers: [StreakService],
  exports: [StreakService],
})
export class StreakModule {}
