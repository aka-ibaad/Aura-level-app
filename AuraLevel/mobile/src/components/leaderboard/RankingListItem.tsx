import React from 'react';
import { View, Text, Image } from 'react-native';
import { LeaderboardUser } from '../../types/leaderboard.types';
import { LinearGradient } from 'expo-linear-gradient';

interface RankingListItemProps {
  user: LeaderboardUser;
  isCurrentUser?: boolean;
}

export const RankingListItem = ({ user, isCurrentUser = false }: RankingListItemProps) => {
  const isTopThree = user.rank <= 3;

  return (
    <View
      className={`flex-row items-center p-4 mb-2 rounded-2xl border ${
        isCurrentUser
          ? 'bg-aura-primary/20 border-aura-primary/50'
          : 'bg-aura-card border-aura-border'
      }`}
    >
      {/* Rank Indicator */}
      <View className="w-10 items-center justify-center mr-3">
        {user.rank === 1 ? (
          <Text className="text-3xl">🥇</Text>
        ) : user.rank === 2 ? (
          <Text className="text-3xl">🥈</Text>
        ) : user.rank === 3 ? (
          <Text className="text-3xl">🥉</Text>
        ) : (
          <Text className="text-aura-light font-bold text-lg">{user.rank}</Text>
        )}
      </View>

      {/* Avatar */}
      <View className="relative w-12 h-12 rounded-full mr-4 bg-aura-dark items-center justify-center border border-aura-border">
        {user.avatarUrl ? (
          <Image source={{ uri: user.avatarUrl }} className="w-full h-full rounded-full" />
        ) : (
          <Text className="text-xl">👤</Text>
        )}
      </View>

      {/* User Info */}
      <View className="flex-1">
        <Text className="text-aura-light font-bold text-base" numberOfLines={1}>
          {user.displayName || user.username}
        </Text>
        <Text className="text-gray-400 text-xs mt-0.5">Lvl {Math.floor(user.experience / 1000) + 1}</Text>
      </View>

      {/* Points */}
      <View className="items-end">
        <Text className="text-aura-primaryLight font-bold text-base">
          {user.points.toLocaleString()} AP
        </Text>
        {user.previousRank && user.rank < user.previousRank && (
          <View className="flex-row items-center mt-1">
            <Text className="text-green-400 text-xs">▲</Text>
            <Text className="text-green-400 text-xs ml-1">{user.previousRank - user.rank}</Text>
          </View>
        )}
      </View>
    </View>
  );
};
