import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export const RankCard = () => {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity 
      activeOpacity={0.8}
      onPress={() => navigation.navigate('Leaderboard')}
      className="bg-aura-card border border-aura-border rounded-2xl flex-1 ml-2 overflow-hidden shadow-[0_0_15px_rgba(59,130,246,0.1)]"
    >
      <LinearGradient
        colors={['rgba(59,130,246,0.1)', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-4 h-full justify-between"
      >
        <Text className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-2">Global Rank</Text>
        <View className="flex-row items-baseline mb-1">
          <Text className="text-aura-secondary text-2xl font-bold">#</Text>
          <Text className="text-aura-light text-3xl font-extrabold ml-1">42</Text>
        </View>
        <Text className="text-aura-primaryLight text-xs">Top 5%</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};
