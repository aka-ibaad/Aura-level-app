import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AuraProgressCardProps {
  points: number;
}

export const AuraProgressCard = ({ points }: AuraProgressCardProps) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const prevPoints = useRef(points);

  useEffect(() => {
    if (points > prevPoints.current) {
      // Trigger Point Gain Animation
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 1.1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(scaleValue, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]).start();
      prevPoints.current = points;
    }
  }, [points]);

  return (
    <Animated.View 
      style={{ transform: [{ scale: scaleValue }] }}
      className="w-full rounded-3xl overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.2)] mb-4"
    >
      <LinearGradient
        colors={['#1e1b4b', '#4c1d95', '#8b5cf6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-6 items-center"
      >
        <Text className="text-aura-primaryLight font-medium mb-1 uppercase tracking-widest text-xs">Total Aura Points</Text>
        <View className="flex-row items-end">
          <Text className="text-white text-5xl font-extrabold tracking-tight">{points.toLocaleString()}</Text>
          <Text className="text-aura-primaryLight ml-2 mb-1 text-lg font-bold">AP</Text>
        </View>
        
        {/* Decorative elements */}
        <View className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full opacity-10 blur-xl" />
        <View className="absolute -bottom-10 -left-10 w-32 h-32 bg-aura-secondary rounded-full opacity-20 blur-xl" />
      </LinearGradient>
    </Animated.View>
  );
};
