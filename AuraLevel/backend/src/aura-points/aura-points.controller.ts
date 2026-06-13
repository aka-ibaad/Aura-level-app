import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuraPointsService } from './aura-points.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import type { Request } from 'express';

@Controller('v1/aura-points')
@UseGuards(FirebaseAuthGuard)
export class AuraPointsController {
  constructor(private readonly auraPointsService: AuraPointsService) {}

  @Get('me')
  getMyPoints(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.auraPointsService.getMyPoints(userId);
  }

  @Get('history')
  getHistory(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.auraPointsService.getHistory(userId);
  }

  @Post('add')
  addPoints(@Req() req: Request, @Body() data: { amount: number; source: string }) {
    const userId = (req as any).user.sub;
    return this.auraPointsService.addPoints(userId, data.amount, data.source);
  }
}
