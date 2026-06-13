import { Module } from '@nestjs/common';
import { LevelController } from './level.controller';
import { LevelService } from './level.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuraPointsModule } from '../aura-points/aura-points.module';

@Module({
  imports: [PrismaModule, AuraPointsModule],
  controllers: [LevelController],
  providers: [LevelService],
  exports: [LevelService],
})
export class LevelModule {}
