import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SocialService {
  constructor(private readonly prisma: PrismaService) {}

  async followUser(followerId: string, followingId: string) {
    if (followerId === followingId) {
      throw new BadRequestException('You cannot follow yourself');
    }

    const targetUser = await this.prisma.user.findUnique({ where: { id: followingId } });
    if (!targetUser) throw new NotFoundException('User not found');

    const existingFollow = await this.prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    if (existingFollow) return { message: 'Already following' };

    await this.prisma.follow.create({
      data: {
        followerId,
        followingId,
      },
    });

    return { message: 'Successfully followed user' };
  }

  async unfollowUser(followerId: string, followingId: string) {
    const existingFollow = await this.prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    if (!existingFollow) return { message: 'Not following this user' };

    await this.prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    return { message: 'Successfully unfollowed user' };
  }

  async getFollowers(userId: string) {
    const follows = await this.prisma.follow.findMany({
      where: { followingId: userId },
      include: {
        follower: {
          include: {
            profile: true,
            level: true,
          },
        },
      },
    });

      return follows.map(f => {
        const follower: any = f.follower;
        return {
          userId: follower.id,
          username: follower.username,
          displayName: follower.profile?.displayName || null,
          avatarUrl: follower.profile?.avatarUrl || null,
          level: follower.level?.levelNumber || 1,
        };
      });
  }

  async getFollowing(userId: string) {
    const follows = await this.prisma.follow.findMany({
      where: { followerId: userId },
      include: {
        following: {
          include: {
            profile: true,
            level: true,
          },
        },
      },
    });

      return follows.map(f => {
        const following: any = f.following;
        return {
          userId: following.id,
          username: following.username,
          displayName: following.profile?.displayName || null,
          avatarUrl: following.profile?.avatarUrl || null,
          level: following.level?.levelNumber || 1,
        };
      });
  }

  async searchUsers(query: string, currentUserId: string) {
    if (!query || query.length < 3) return [];

    const users = await this.prisma.user.findMany({
      where: {
        AND: [
          { id: { not: currentUserId } },
          { isBanned: false },
          { deletedAt: null },
          {
            OR: [
              { username: { contains: query } },
            ],
          },
        ],
      },
      include: {
        profile: true,
        level: true,
      },
      take: 20,
    });

    return users.map(u => ({
      userId: u.id,
      username: u.username,
      displayName: u.profile?.displayName || null,
      avatarUrl: u.profile?.avatarUrl || null,
      level: u.level?.levelNumber || 1,
    }));
  }
}
