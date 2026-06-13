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

export abstract class LeaderboardProvider {
  /**
   * Retrieves the top users for a specific leaderboard type and scope.
   */
  abstract getTopUsers(
    type: string, // GLOBAL, COUNTRY, CITY, FRIENDS
    scopeId: string | null, // e.g., 'US', 'New York', or null for global
    period: string, // e.g., 'all-time', '2024-W01'
    limit: number,
    offset: number,
    userId: string, // the user requesting the leaderboard (useful for FRIENDS)
  ): Promise<LeaderboardResult>;

  /**
   * Retrieves the specific rank and context for a user.
   */
  abstract getUserRank(
    userId: string,
    type: string,
    scopeId: string | null,
    period: string,
  ): Promise<LeaderboardUser | null>;
}
