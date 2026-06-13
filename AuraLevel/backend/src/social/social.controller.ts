import { Controller, Get, Post, Delete, Param, Query, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { SocialService } from './social.service';
import type { Request } from 'express';

@Controller('v1/social')
@UseGuards(JwtAuthGuard)
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Get('search')
  searchUsers(@Req() req: Request, @Query('q') query: string) {
    const currentUserId = (req as any).user.userId;
    return this.socialService.searchUsers(query, currentUserId);
  }

  @Get('followers/:userId')
  getFollowers(@Param('userId') userId: string) {
    return this.socialService.getFollowers(userId);
  }

  @Get('following/:userId')
  getFollowing(@Param('userId') userId: string) {
    return this.socialService.getFollowing(userId);
  }

  @Post('follow/:userId')
  followUser(@Req() req: Request, @Param('userId') followingId: string) {
    const followerId = (req as any).user.userId;
    return this.socialService.followUser(followerId, followingId);
  }

  @Delete('follow/:userId')
  unfollowUser(@Req() req: Request, @Param('userId') followingId: string) {
    const followerId = (req as any).user.userId;
    return this.socialService.unfollowUser(followerId, followingId);
  }
}
