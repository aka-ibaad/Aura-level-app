import { Controller, Get, Patch, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { FirebaseAuthGuard } from '../common/guards/firebase-auth.guard';
import type { Request } from 'express';

@Controller('v1/users')
@UseGuards(FirebaseAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getMe(@Req() req: Request) {
    const user = (req as any).user;
    return this.usersService.getMe(user.firebaseUid);
  }

  @Patch('me')
  updateMe(@Req() req: Request, @Body() data: { username?: string }) {
    const user = (req as any).user;
    return this.usersService.updateMe(user.firebaseUid, data);
  }
}
