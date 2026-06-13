import React, { useState, useEffect } from 'react';
import { View, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/authStore';
import { UserHeader } from '../../components/dashboard/UserHeader';
import { AuraProgressCard } from '../../components/dashboard/AuraProgressCard';
import { LevelProgressBar } from '../../components/dashboard/LevelProgressBar';
import { StreakCard } from '../../components/dashboard/StreakCard';
import { RankCard } from '../../components/dashboard/RankCard';
import { DailyMissionPreview } from '../../components/dashboard/DailyMissionPreview';
// import { api } from '../../services/api'; // Commented out until backend is fully hooked up

export const DashboardScreen = () => {
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);
  
  // Mock State - replace with API calls later
  const [dashboardData, setDashboardData] = useState({
    points: 0,
    level: 1,
    currentXp: 0,
    nextLevelXp: 500,
    progressPercentage: 0,
    currentStreak: 0,
    longestStreak: 0,
    isLoading: true,
  });

  const loadData = async () => {
    // In the future:
    // const [pointsRes, levelRes, streakRes] = await Promise.all([
    //   api.get('/aura-points/me'),
    //   api.get('/levels/progress'),
    //   api.get('/streaks/me')
    // ]);
    
    // Using mock data for MVP UI testing, simulating API latency
    setTimeout(() => {
      setDashboardData({
        points: 4250,
        level: 5,
        currentXp: 1250,
        nextLevelXp: 3000,
        progressPercentage: 41.6, // (1250/3000)*100
        currentStreak: 12,
        longestStreak: 21,
        isLoading: false,
      });
      setRefreshing(false);
    }, 1000);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate getting more points on refresh to test animation
    setDashboardData(prev => ({ ...prev, points: prev.points + 50 }));
    setTimeout(() => setRefreshing(false), 800);
  };

  if (dashboardData.isLoading) {
    return (
      <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark justify-center items-center">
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
            tintColor="#8b5cf6" // Neon purple loader
          />
        }
      >
        <UserHeader username={user?.username || 'Athlete'} />
        
        <AuraProgressCard points={dashboardData.points} />
        
        <LevelProgressBar 
          level={dashboardData.level}
          currentXp={dashboardData.currentXp}
          nextLevelXp={dashboardData.nextLevelXp}
          progressPercentage={dashboardData.progressPercentage}
        />
        
        <View className="flex-row justify-between mb-4">
          <StreakCard currentStreak={dashboardData.currentStreak} longestStreak={dashboardData.longestStreak} />
          <RankCard />
        </View>

        <DailyMissionPreview />
        
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
};
