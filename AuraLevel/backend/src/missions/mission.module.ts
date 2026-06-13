import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MissionService } from './mission.service';
import { MissionController } from './mission.controller';
import { MissionProgressService } from './mission-progress.service';
import { MissionProgressController } from './mission-progress.controller';
import { MissionSchedulerService } from './mission-scheduler.service';
import { MissionGenerationService } from './mission-generation.service';
import { MissionGenerationStrategy } from './mission-generation.strategy';
import { MockMissionGenerator } from './mock-mission.generator';
import { FutureOpenAIMissionGenerator } from './openai-mission.generator';
import { AuraPointsModule } from '../aura-points/aura-points.module';
import { LevelModule } from '../level/level.module';
import { StreakModule } from '../streak/streak.module';

@Module({
  imports: [AuraPointsModule, LevelModule, StreakModule],
  providers: [
    PrismaService,
    MissionService,
    MissionProgressService,
    MissionSchedulerService,
    MissionGenerationService,
    MockMissionGenerator,
    FutureOpenAIMissionGenerator,
    // Swap useClass to FutureOpenAIMissionGenerator when OpenAI is ready
    {
      provide: MissionGenerationStrategy,
      useClass: MockMissionGenerator,
    },
  ],
  controllers: [MissionController, MissionProgressController],
  exports: [MissionService, MissionProgressService],
})
export class MissionModule {}
