import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';

interface LevelProgressBarProps {
  level: number;
  currentXp: number;
  nextLevelXp: number;
  progressPercentage: number;
}

export const LevelProgressBar = ({ level, currentXp, nextLevelXp, progressPercentage }: LevelProgressBarProps) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progressPercentage,
      duration: 1000,
      useNativeDriver: false, // width animation doesn't support native driver
    }).start();
  }, [progressPercentage]);

  return (
    <View className="bg-aura-card border border-aura-border rounded-2xl p-4 mb-4">
      <View className="flex-row justify-between items-end mb-3">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-aura-primary items-center justify-center mr-3 shadow-[0_0_10px_rgba(139,92,246,0.5)]">
            <Text className="text-white font-bold text-lg">{level}</Text>
          </View>
          <View>
            <Text className="text-gray-400 text-xs uppercase tracking-wider">Current Rank</Text>
            <Text className="text-aura-light font-bold">Novice</Text>
          </View>
        </View>
        <Text className="text-aura-primaryLight font-medium text-sm">
          {currentXp} / {nextLevelXp} XP
        </Text>
      </View>

      <View className="w-full h-3 bg-[#1e1b4b] rounded-full overflow-hidden">
        <Animated.View 
          className="h-full bg-aura-primary rounded-full"
          style={{ 
            width: animatedWidth.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
            }) 
          }}
        />
      </View>
      <Text className="text-gray-500 text-xs mt-2 text-right">
        {nextLevelXp - currentXp} XP to Level {level + 1}
      </Text>
    </View>
  );
};
