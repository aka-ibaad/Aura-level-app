import { Module } from '@nestjs/common';
import { AuraPointsController } from './aura-points.controller';
import { AuraPointsService } from './aura-points.service';

@Module({
  controllers: [AuraPointsController],
  providers: [AuraPointsService]
})
export class AuraPointsModule {}
