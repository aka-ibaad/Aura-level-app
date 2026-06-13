import { Controller, Post, Param, Body, UseGuards, Req } from '@nestjs/common';
import { MissionProgressService } from './mission-progress.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('v1/missions')
@UseGuards(JwtAuthGuard)
export class MissionProgressController {
  constructor(private readonly missionProgressService: MissionProgressService) {}

  @Post(':id/progress')
  updateProgress(
    @Req() req: Request,
    @Param('id') missionId: string,
    @Body() body: { currentValue: number },
  ) {
    const userId = (req as any).user.userId;
    return this.missionProgressService.updateProgress(
      missionId,
      userId,
      body.currentValue,
    );
  }

  @Post(':id/complete')
  completeMission(@Req() req: Request, @Param('id') missionId: string) {
    const userId = (req as any).user.userId;
    return this.missionProgressService.completeMission(missionId, userId);
  }
}
