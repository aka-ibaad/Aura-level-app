import React from 'react';
import { View, Text, Image } from 'react-native';
import { LeaderboardUser } from '../../types/leaderboard.types';

interface UserRankCardProps {
  userRank: LeaderboardUser | null;
}

export const UserRankCard = ({ userRank }: UserRankCardProps) => {
  if (!userRank) return null;

  return (
    <View className="absolute bottom-0 w-full bg-aura-dark/95 border-t border-aura-primary/50 px-4 py-4 backdrop-blur-xl pb-8">
      <View className="flex-row items-center justify-between">
        
        {/* Left Side: Rank and Info */}
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-aura-primary/30 rounded-full items-center justify-center border border-aura-primary mr-3">
            <Text className="text-white font-extrabold text-lg">{userRank.rank}</Text>
          </View>
          
          <View className="flex-1">
            <Text className="text-gray-400 text-xs tracking-wider uppercase">Your Rank</Text>
            <Text className="text-white font-bold text-base" numberOfLines={1}>
              {userRank.displayName || userRank.username}
            </Text>
          </View>
        </View>

        {/* Right Side: Points */}
        <View className="items-end">
          <View className="bg-aura-card border border-aura-border px-3 py-1 rounded-full">
            <Text className="text-aura-primaryLight font-bold text-sm">
              {userRank.points.toLocaleString()} AP
            </Text>
          </View>
          {userRank.previousRank && userRank.rank < userRank.previousRank && (
            <Text className="text-green-400 text-xs mt-1 font-medium">
              ↑ Moved up {userRank.previousRank - userRank.rank}
            </Text>
          )}
        </View>

      </View>
    </View>
  );
};
