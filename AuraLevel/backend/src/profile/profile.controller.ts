import { Controller, Get, Patch, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Prisma } from '@prisma/client';
import type { Request } from 'express';

@Controller('v1/profiles')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(':username')
  getProfile(@Param('username') username: string) {
    return this.profileService.getProfileByUsername(username);
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateProfile(@Req() req: Request, @Body() data: Prisma.ProfileUpdateInput) {
    const user = (req as any).user;
    return this.profileService.updateProfile(user.userId, data);
  }
}
