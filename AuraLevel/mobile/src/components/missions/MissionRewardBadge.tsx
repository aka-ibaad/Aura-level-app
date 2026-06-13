import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';

interface MissionRewardBadgeProps {
  points: number;
  xp: number;
  size?: 'sm' | 'lg';
}

export const MissionRewardBadge = ({
  points,
  xp,
  size = 'sm',
}: MissionRewardBadgeProps) => {
  const glowAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0.6, duration: 1200, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  const textSize = size === 'lg' ? 'text-base font-extrabold' : 'text-xs font-bold';

  return (
    <Animated.View
      style={{ opacity: glowAnim }}
      className="flex-row items-center gap-x-3"
    >
      <View
        className={`flex-row items-center ${
          size === 'lg' ? 'px-4 py-2' : 'px-2 py-1'
        } rounded-xl bg-violet-900/40 border border-violet-500/30`}
      >
        <Text className="text-lg mr-1">⚡</Text>
        <Text className={`text-aura-primaryLight ${textSize}`}>
          +{points} AP
        </Text>
      </View>

      <View
        className={`flex-row items-center ${
          size === 'lg' ? 'px-4 py-2' : 'px-2 py-1'
        } rounded-xl bg-blue-900/40 border border-blue-500/30`}
      >
        <Text className="text-lg mr-1">⭐</Text>
        <Text className={`text-blue-300 ${textSize}`}>+{xp} XP</Text>
      </View>
    </Animated.View>
  );
};
