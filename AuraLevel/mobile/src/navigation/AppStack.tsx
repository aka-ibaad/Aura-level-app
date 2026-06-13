import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardScreen } from '../screens/App/DashboardScreen';
import { DailyMissionsScreen } from '../screens/App/DailyMissionsScreen';
import { MissionDetailScreen } from '../screens/App/MissionDetailScreen';
import { LeaderboardScreen } from '../screens/App/LeaderboardScreen';
import { DailyMission } from '../types/mission.types';

export type AppStackParamList = {
  Dashboard: undefined;
  DailyMissions: undefined;
  MissionDetail: { mission: DailyMission };
  Leaderboard: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0a0a0a' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="DailyMissions" component={DailyMissionsScreen} />
      <Stack.Screen name="MissionDetail" component={MissionDetailScreen} />
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
    </Stack.Navigator>
  );
};
