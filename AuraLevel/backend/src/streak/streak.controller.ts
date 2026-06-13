import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { StreakService } from './streak.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('v1/streaks')
@UseGuards(JwtAuthGuard)
export class StreakController {
  constructor(private readonly streakService: StreakService) {}

  @Get('me')
  getMyStreak(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.streakService.getMyStreak(userId);
  }
}
