import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { LevelService } from './level.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import type { Request } from 'express';

@Controller('v1/levels')
@UseGuards(FirebaseAuthGuard)
export class LevelController {
  constructor(private readonly levelService: LevelService) {}

  @Get('me')
  getMyLevel(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.levelService.getMyLevel(userId);
  }

  @Get('progress')
  getProgress(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.levelService.getProgress(userId);
  }
}
