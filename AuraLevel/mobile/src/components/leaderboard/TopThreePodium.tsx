import React from 'react';
import { View, Text, Image } from 'react-native';
import { LeaderboardUser } from '../../types/leaderboard.types';

interface TopThreePodiumProps {
  topThree: LeaderboardUser[];
}

export const TopThreePodium = ({ topThree }: TopThreePodiumProps) => {
  if (!topThree || topThree.length === 0) return null;

  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  const renderPodiumItem = (user: LeaderboardUser | undefined, rank: number) => {
    if (!user) return <View className="flex-1" />;

    const heightClass = rank === 1 ? 'h-32' : rank === 2 ? 'h-24' : 'h-20';
    const bgClass =
      rank === 1 ? 'bg-yellow-500/30 border-yellow-500/50' :
      rank === 2 ? 'bg-gray-400/30 border-gray-400/50' :
      'bg-orange-700/30 border-orange-700/50';

    const crown = rank === 1 ? '👑' : '';

    return (
      <View className="flex-1 items-center justify-end px-1">
        <View className="items-center mb-2">
          {crown ? <Text className="text-xl mb-1">{crown}</Text> : null}
          <View className={`w-14 h-14 rounded-full bg-aura-dark items-center justify-center border-2 ${
            rank === 1 ? 'border-yellow-400 w-16 h-16' : 'border-aura-border'
          }`}>
            {user.avatarUrl ? (
              <Image source={{ uri: user.avatarUrl }} className="w-full h-full rounded-full" />
            ) : (
              <Text className="text-2xl">👤</Text>
            )}
          </View>
          <Text className="text-aura-light font-bold text-xs mt-2" numberOfLines={1}>
            {user.displayName || user.username}
          </Text>
          <Text className="text-aura-primaryLight font-bold text-xs">
            {user.points > 1000 ? (user.points / 1000).toFixed(1) + 'k' : user.points} AP
          </Text>
        </View>

        <View className={`w-full ${heightClass} ${bgClass} border rounded-t-lg items-center pt-2`}>
          <Text className="text-white font-extrabold text-2xl opacity-70">{rank}</Text>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-row items-end justify-center w-full h-56 px-4">
      {renderPodiumItem(second, 2)}
      {renderPodiumItem(first, 1)}
      {renderPodiumItem(third, 3)}
    </View>
  );
};
