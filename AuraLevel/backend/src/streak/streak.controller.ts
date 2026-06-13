import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { StreakService } from './streak.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import type { Request } from 'express';

@Controller('v1/streaks')
@UseGuards(FirebaseAuthGuard)
export class StreakController {
  constructor(private readonly streakService: StreakService) {}

  @Get('me')
  getMyStreak(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.streakService.getMyStreak(userId);
  }
}
