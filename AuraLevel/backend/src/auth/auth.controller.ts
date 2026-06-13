import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import type { Request } from 'express';

@Controller('v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body('token') token: string) {
    return this.authService.login(token);
  }

  @Post('register')
  async register(@Body('token') token: string, @Body('username') username: string) {
    return this.authService.register(token, username);
  }

  @Post('refresh')
  async refresh(@Body('refresh_token') token: string) {
    return this.authService.refresh(token);
  }

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  getMe(@Req() req: Request) {
    return (req as any).user;
  }
}
