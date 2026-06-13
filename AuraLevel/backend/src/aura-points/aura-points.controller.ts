import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuraPointsService } from './aura-points.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('v1/aura-points')
@UseGuards(JwtAuthGuard)
export class AuraPointsController {
  constructor(private readonly auraPointsService: AuraPointsService) {}

  @Get('me')
  getMyPoints(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.auraPointsService.getMyPoints(userId);
  }

  @Get('history')
  getHistory(@Req() req: Request) {
    const userId = (req as any).user.userId;
    return this.auraPointsService.getHistory(userId);
  }

  @Post('add')
  addPoints(@Req() req: Request, @Body() data: { amount: number; source: string; description?: string }) {
    const userId = (req as any).user.userId;
    return this.auraPointsService.addPoints(userId, data.amount, data.source, data.description);
  }

  @Post('deduct')
  deductPoints(@Req() req: Request, @Body() data: { amount: number; source: string; description?: string }) {
    const userId = (req as any).user.userId;
    return this.auraPointsService.deductPoints(userId, data.amount, data.source, data.description);
  }
}
