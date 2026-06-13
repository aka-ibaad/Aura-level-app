import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const DailyMissionPreview = () => {
  const navigation = useNavigation<any>();

  return (
    <View className="mt-4">
      <View className="flex-row justify-between items-end mb-3">
        <Text className="text-aura-light text-xl font-bold">Daily Mission</Text>
        <TouchableOpacity onPress={() => navigation.navigate('DailyMissions')}>
          <Text className="text-aura-primaryLight text-sm font-medium">View All</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate('DailyMissions')}
        className="bg-aura-card border border-aura-border rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
      >
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <View className="bg-aura-primary/20 self-start px-2 py-1 rounded mb-2">
              <Text className="text-aura-primaryLight text-xs font-bold tracking-widest uppercase">Endurance</Text>
            </View>
            <Text className="text-aura-light text-lg font-bold mb-1">5K Morning Run</Text>
            <Text className="text-gray-400 text-sm">Complete a 5km run before 10 AM to earn bonus aura points.</Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-aura-dark items-center justify-center border border-aura-border ml-3">
            <Text className="text-xl">🏃</Text>
          </View>
        </View>

        <View className="flex-row items-center justify-between mt-2 pt-3 border-t border-aura-border">
          <View className="flex-row items-center">
            <Text className="text-gray-400 text-xs">Reward: </Text>
            <Text className="text-aura-secondary font-bold text-sm ml-1">+250 AP</Text>
          </View>
          <Text className="text-aura-primary font-bold text-sm">Start Mission →</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};
