import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MissionRewardBadge } from '../../components/missions/MissionRewardBadge';
import { MissionCompletionModal } from '../../components/missions/MissionCompletionModal';
import { DailyMission } from '../../types/mission.types';

const CATEGORY_ICONS: Record<string, string> = {
  STEPS: '👟',
  RUNNING: '🏃',
  WORKOUT: '💪',
  WATER: '💧',
  SLEEP: '😴',
  STRETCHING: '🧘',
  MEDITATION: '🧠',
};

const DIFFICULTY_GRADIENT: Record<string, [string, string]> = {
  EASY: ['#064e3b', '#065f46'],
  MEDIUM: ['#78350f', '#92400e'],
  HARD: ['#7c2d12', '#9a3412'],
  ELITE: ['#4c0519', '#881337'],
};

export const MissionDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const mission: DailyMission = route.params?.mission;

  const [currentValue, setCurrentValue] = useState(mission.currentValue);
  const [status, setStatus] = useState(mission.status);
  const [completionModal, setCompletionModal] = useState(false);
  const [completing, setCompleting] = useState(false);

  const progress = mission.targetValue
    ? Math.min((currentValue / mission.targetValue) * 100, 100)
    : 0;

  const handleComplete = async () => {
    if (completing || status === 'COMPLETED') return;
    setCompleting(true);

    // TODO: call api.post(`/v1/missions/${mission.missionId}/complete`)
    setTimeout(() => {
      setStatus('COMPLETED');
      setCurrentValue(mission.targetValue ?? currentValue);
      setCompleting(false);
      setCompletionModal(true);
    }, 600);
  };

  const handleLogProgress = (increment: number) => {
    if (status === 'COMPLETED' || status === 'EXPIRED') return;
    const newVal = Math.min(currentValue + increment, mission.targetValue ?? Infinity);
    setCurrentValue(newVal);

    // TODO: call api.post(`/v1/missions/${mission.missionId}/progress`, { currentValue: newVal })
    if (mission.targetValue && newVal >= mission.targetValue) {
      setStatus('COMPLETED');
      setCompletionModal(true);
    } else {
      setStatus('IN_PROGRESS');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <LinearGradient
          colors={DIFFICULTY_GRADIENT[mission.difficulty] ?? ['#1e1b4b', '#312e81']}
          className="px-5 pt-5 pb-8"
        >
          <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
            <Text className="text-gray-300 text-sm">← Back</Text>
          </TouchableOpacity>

          <Text className="text-4xl mb-3">{CATEGORY_ICONS[mission.category] ?? '⚡'}</Text>
          <Text className="text-gray-300 text-xs uppercase tracking-widest mb-1">
            {mission.category} · {mission.difficulty}
          </Text>
          <Text className="text-white text-2xl font-extrabold mb-2">{mission.title}</Text>
          <Text className="text-gray-300 text-sm leading-relaxed">{mission.description}</Text>
        </LinearGradient>

        <View className="px-4 -mt-4">
          {/* Progress Card */}
          {mission.targetValue != null && (
            <View className="bg-aura-card border border-aura-border rounded-2xl p-5 mb-4">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-aura-light font-bold text-base">Progress</Text>
                <Text className="text-aura-primaryLight font-bold">
                  {currentValue} / {mission.targetValue} {mission.unit}
                </Text>
              </View>

              <View className="w-full h-4 bg-[#1e1b4b] rounded-full overflow-hidden mb-3">
                <View
                  className="h-full bg-aura-primary rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </View>

              {/* Quick log buttons */}
              {status !== 'COMPLETED' && status !== 'EXPIRED' && (
                <View className="flex-row gap-x-2 mt-1">
                  {[100, 500, 1000].map((inc) => (
                    <TouchableOpacity
                      key={inc}
                      onPress={() => handleLogProgress(inc)}
                      className="flex-1 bg-aura-dark border border-aura-border py-2 rounded-xl items-center"
                    >
                      <Text className="text-aura-primaryLight text-sm font-bold">
                        +{inc >= 1000 ? `${inc / 1000}k` : inc}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Instructions */}
          {mission.instructions && (
            <View className="bg-aura-card border border-aura-border rounded-2xl p-5 mb-4">
              <Text className="text-aura-light font-bold mb-2">How to complete</Text>
              <Text className="text-gray-400 text-sm leading-relaxed">
                {mission.instructions}
              </Text>
            </View>
          )}

          {/* Rewards */}
          <View className="bg-aura-card border border-aura-border rounded-2xl p-5 mb-4">
            <Text className="text-aura-light font-bold mb-3">Rewards</Text>
            <MissionRewardBadge
              points={mission.pointsReward}
              xp={mission.experienceReward}
              size="lg"
            />
          </View>

          {/* Complete CTA */}
          {status !== 'COMPLETED' && status !== 'EXPIRED' && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleComplete}
              disabled={completing}
              className="bg-aura-primary rounded-2xl py-4 items-center mb-6"
            >
              <Text className="text-white font-extrabold text-base">
                {completing ? 'Completing...' : '✓ Mark as Complete'}
              </Text>
            </TouchableOpacity>
          )}

          {status === 'COMPLETED' && (
            <View className="bg-green-900/30 border border-green-500/30 rounded-2xl py-4 items-center mb-6">
              <Text className="text-green-400 font-extrabold text-base">
                🏆 Mission Completed!
              </Text>
            </View>
          )}

          <View className="h-6" />
        </View>
      </ScrollView>

      <MissionCompletionModal
        visible={completionModal}
        missionTitle={mission.title}
        pointsReward={mission.pointsReward}
        experienceReward={mission.experienceReward}
        onClose={() => {
          setCompletionModal(false);
          navigation.goBack();
        }}
      />
    </SafeAreaView>
  );
};
