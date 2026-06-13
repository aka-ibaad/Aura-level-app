import { Controller, Get, Param, Query, UseGuards, Req } from '@nestjs/common';
import { MissionService } from './mission.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('v1/missions')
@UseGuards(JwtAuthGuard)
export class MissionController {
  constructor(private readonly missionService: MissionService) {}

  @Get('today')
  getTodaysMissions(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.missionService.getTodaysMissions(userId);
  }

  @Get('history')
  getHistory(
    @Req() req: Request,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    const userId = (req as any).user.userId;
    return this.missionService.getMissionHistory(
      userId,
      parseInt(page, 10),
      parseInt(limit, 10),
    );
  }

  @Get(':id')
  getMissionById(@Req() req: Request, @Param('id') missionId: string) {
    const userId = (req as any).user.userId;
    return this.missionService.getMissionById(missionId, userId);
  }
}
