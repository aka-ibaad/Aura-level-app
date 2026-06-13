import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MissionCard } from '../../components/missions/MissionCard';
import { MissionCompletionModal } from '../../components/missions/MissionCompletionModal';
import { DailyMission } from '../../types/mission.types';

// ─── Mock data (replace with API call when backend is ready) ─────────────────
const MOCK_MISSIONS: DailyMission[] = [
  {
    progressId: '1',
    missionId: 'mission-1',
    title: 'Morning Walk',
    description: 'Start your day with an energizing walk.',
    category: 'STEPS',
    difficulty: 'EASY',
    pointsReward: 55,
    experienceReward: 110,
    targetValue: 7000,
    currentValue: 3200,
    unit: 'steps',
    status: 'IN_PROGRESS',
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    progressId: '2',
    missionId: 'mission-2',
    title: 'Hydration Goal',
    description: 'Stay hydrated by drinking 3L of water today.',
    category: 'WATER',
    difficulty: 'EASY',
    pointsReward: 33,
    experienceReward: 66,
    targetValue: 3,
    currentValue: 1,
    unit: 'litres',
    status: 'IN_PROGRESS',
  },
  {
    progressId: '3',
    missionId: 'mission-3',
    title: 'Push-Up Challenge',
    description: 'Complete 30 push-ups to build upper body strength.',
    category: 'WORKOUT',
    difficulty: 'MEDIUM',
    pointsReward: 88,
    experienceReward: 165,
    targetValue: 30,
    currentValue: 0,
    unit: 'reps',
    status: 'PENDING',
  },
];

export const DailyMissionsScreen = () => {
  const navigation = useNavigation<any>();
  const [missions, setMissions] = useState<DailyMission[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Completion modal state
  const [completionModal, setCompletionModal] = useState<{
    visible: boolean;
    mission?: DailyMission;
  }>({ visible: false });

  const loadMissions = useCallback(async () => {
    // TODO: replace with API call
    // const res = await api.get('/v1/missions/today');
    // setMissions(res.data);
    setTimeout(() => {
      setMissions(MOCK_MISSIONS);
      setLoading(false);
      setRefreshing(false);
    }, 600);
  }, []);

  useEffect(() => {
    loadMissions();
  }, [loadMissions]);

  const onRefresh = () => {
    setRefreshing(true);
    loadMissions();
  };

  const completedCount = missions.filter((m) => m.status === 'COMPLETED').length;
  const totalCount = missions.length;

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark items-center justify-center">
        <ActivityIndicator size="large" color="#8b5cf6" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark">
      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#8b5cf6"
          />
        }
      >
        {/* Header */}
        <View className="mt-4 mb-6">
          <Text className="text-gray-400 text-sm">Today's Challenges</Text>
          <Text className="text-aura-light text-3xl font-extrabold">Daily Missions</Text>

          {/* Progress summary */}
          <View className="mt-3 flex-row items-center gap-x-3">
            <View className="flex-1 bg-aura-card border border-aura-border rounded-2xl px-4 py-3 flex-row items-center justify-between">
              <Text className="text-gray-400 text-sm">Completed</Text>
              <Text className="text-aura-light font-bold text-lg">
                {completedCount}/{totalCount}
              </Text>
            </View>
            <View className="bg-aura-card border border-violet-500/30 rounded-2xl px-4 py-3">
              <Text className="text-aura-primaryLight font-bold text-sm">
                🔥 Today
              </Text>
            </View>
          </View>
        </View>

        {/* Mission Cards */}
        {missions.length === 0 ? (
          <View className="flex-1 items-center justify-center py-20">
            <Text className="text-4xl mb-3">🌙</Text>
            <Text className="text-aura-light text-lg font-bold text-center">
              No missions yet
            </Text>
            <Text className="text-gray-400 text-sm text-center mt-1">
              New missions will be generated at midnight.
            </Text>
          </View>
        ) : (
          missions.map((mission) => (
            <MissionCard
              key={mission.progressId}
              {...mission}
              onPress={() =>
                navigation.navigate('MissionDetail', { mission })
              }
            />
          ))
        )}

        <View className="h-10" />
      </ScrollView>

      {/* Completion Modal */}
      <MissionCompletionModal
        visible={completionModal.visible}
        missionTitle={completionModal.mission?.title ?? ''}
        pointsReward={completionModal.mission?.pointsReward ?? 0}
        experienceReward={completionModal.mission?.experienceReward ?? 0}
        onClose={() => setCompletionModal({ visible: false })}
      />
    </SafeAreaView>
  );
};
