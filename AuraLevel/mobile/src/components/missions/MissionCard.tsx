import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { MissionCategory, MissionDifficulty, MissionStatus } from '../types/mission.types';

interface MissionCardProps {
  progressId: string;
  missionId: string;
  title: string;
  description: string;
  category: MissionCategory;
  difficulty: MissionDifficulty;
  pointsReward: number;
  experienceReward: number;
  targetValue?: number;
  currentValue: number;
  unit?: string;
  status: MissionStatus;
  onPress?: () => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  STEPS: '👟',
  RUNNING: '🏃',
  WORKOUT: '💪',
  WATER: '💧',
  SLEEP: '😴',
  STRETCHING: '🧘',
  MEDITATION: '🧠',
};

const DIFFICULTY_COLORS: Record<string, string> = {
  EASY: 'text-green-400',
  MEDIUM: 'text-yellow-400',
  HARD: 'text-orange-400',
  ELITE: 'text-red-400',
};

const DIFFICULTY_BORDER: Record<string, string> = {
  EASY: 'border-green-500/30',
  MEDIUM: 'border-yellow-500/30',
  HARD: 'border-orange-500/30',
  ELITE: 'border-red-500/30',
};

export const MissionCard = ({
  title,
  description,
  category,
  difficulty,
  pointsReward,
  experienceReward,
  targetValue,
  currentValue,
  unit,
  status,
  onPress,
}: MissionCardProps) => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const progress = targetValue ? Math.min((currentValue / targetValue) * 100, 100) : 0;
  const isCompleted = status === 'COMPLETED';

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className={`rounded-2xl p-4 mb-3 border ${DIFFICULTY_BORDER[difficulty]} ${
        isCompleted ? 'bg-aura-card/40' : 'bg-aura-card/70'
      } backdrop-blur-md`}
      style={{ opacity: isCompleted ? 0.75 : 1 }}
    >
      {/* Header Row */}
      <View className="flex-row items-start justify-between mb-2">
        <View className="flex-1 mr-3">
          <View className="flex-row items-center mb-1 gap-x-2">
            <Text className="text-2xl">{CATEGORY_ICONS[category] ?? '⚡'}</Text>
            <View className={`px-2 py-0.5 rounded-md bg-black/30`}>
              <Text className={`text-xs font-bold uppercase tracking-wider ${DIFFICULTY_COLORS[difficulty]}`}>
                {difficulty}
              </Text>
            </View>
            {isCompleted && (
              <View className="px-2 py-0.5 rounded-md bg-green-500/20">
                <Text className="text-xs font-bold text-green-400">✓ DONE</Text>
              </View>
            )}
          </View>
          <Text className="text-aura-light text-base font-bold leading-tight">{title}</Text>
          <Text className="text-gray-400 text-xs mt-0.5" numberOfLines={2}>{description}</Text>
        </View>
      </View>

      {/* Progress Bar */}
      {targetValue != null && (
        <View className="mb-3">
          <View className="flex-row justify-between mb-1">
            <Text className="text-gray-500 text-xs">
              {currentValue} / {targetValue} {unit}
            </Text>
            <Text className="text-aura-primaryLight text-xs font-medium">
              {Math.round(progress)}%
            </Text>
          </View>
          <View className="w-full h-2 rounded-full bg-[#1e1b4b]">
            <Animated.View
              className="h-full rounded-full bg-aura-primary"
              style={{
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                }),
              }}
            />
          </View>
        </View>
      )}

      {/* Rewards Row */}
      <View className="flex-row items-center gap-x-3">
        <View className="flex-row items-center bg-violet-900/30 px-2 py-1 rounded-lg">
          <Text className="text-aura-primaryLight font-bold text-xs">+{pointsReward} AP</Text>
        </View>
        <View className="flex-row items-center bg-blue-900/30 px-2 py-1 rounded-lg">
          <Text className="text-blue-400 font-bold text-xs">+{experienceReward} XP</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
