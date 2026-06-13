import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { LevelService } from './level.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('v1/levels')
@UseGuards(JwtAuthGuard)
export class LevelController {
  constructor(private readonly levelService: LevelService) {}

  @Get('me')
  getMyLevel(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.levelService.getMyLevel(userId);
  }

  @Get('progress')
  getProgress(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.levelService.getProgress(userId);
  }
}
