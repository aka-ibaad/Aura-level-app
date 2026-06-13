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
    >
      <LinearGradient
        colors={['#1e1b4b', '#4c1d95', '#8b5cf6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text>Total Aura Points</Text>
        <View>
          <Text>{points.toLocaleString()}</Text>
          <Text>AP</Text>
        </View>
        
        {/* Decorative elements */}
        <View />
        <View />
      </LinearGradient>
    </Animated.View>
  );
};
