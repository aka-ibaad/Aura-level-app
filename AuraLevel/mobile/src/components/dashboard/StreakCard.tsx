import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
}

export const StreakCard = ({ currentStreak, longestStreak }: StreakCardProps) => {
  const fireScale = useRef(new Animated.Value(0.8)).current;
  const fireOpacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Pulse animation for the fire icon
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(fireScale, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(fireScale, {
            toValue: 0.8,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(fireOpacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(fireOpacity, {
            toValue: 0.5,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <View className="bg-aura-card border border-aura-border rounded-2xl p-4 flex-1 mr-2">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-gray-400 text-xs uppercase tracking-wider font-bold">Current Streak</Text>
        <Animated.Text 
          style={{ transform: [{ scale: fireScale }], opacity: fireOpacity }}
          className="text-xl"
        >
          🔥
        </Animated.Text>
      </View>
      <View className="flex-row items-baseline mb-1">
        <Text className="text-aura-light text-3xl font-extrabold">{currentStreak}</Text>
        <Text className="text-gray-400 ml-1 font-medium">Days</Text>
      </View>
      <Text className="text-gray-500 text-xs">Best: {longestStreak} days</Text>
    </View>
  );
};
