export interface LeaderboardUser {
  userId: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  country: string | null;
  city: string | null;
  points: number;
  experience: number;
  rank: number;
  previousRank: number | null;
}

export interface LeaderboardResult {
  entries: LeaderboardUser[];
  totalUsers: number;
  period: string;
}

export type LeaderboardTab = 'GLOBAL' | 'COUNTRY' | 'FRIENDS';
