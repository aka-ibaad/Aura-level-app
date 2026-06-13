import { Module } from '@nestjs/common';
import { AuraPointsController } from './aura-points.controller';
import { AuraPointsService } from './aura-points.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AuraPointsController],
  providers: [AuraPointsService],
  exports: [AuraPointsService],
})
export class AuraPointsModule {}
