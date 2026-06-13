import { Controller, Get, Post, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AchievementService } from './achievement.service';
import type { Request } from 'express';

@Controller('v1/achievements')
@UseGuards(JwtAuthGuard)
export class AchievementController {
  constructor(private readonly achievementService: AchievementService) {}

  @Get()
  getAllTemplates() {
    return this.achievementService.getAllTemplates();
  }

  @Get('me')
  getMyAchievements(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.achievementService.getUserAchievements(userId);
  }

  @Post('check')
  checkAchievements(@Req() req: Request) {
    // Manually trigger a check if needed, though most should be event-driven
    const userId = (req as any).user.userId;
    return this.achievementService.checkAllAchievements(userId);
  }
}
