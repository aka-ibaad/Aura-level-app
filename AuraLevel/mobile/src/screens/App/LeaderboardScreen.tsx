import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RankingListItem } from '../../components/leaderboard/RankingListItem';
import { TopThreePodium } from '../../components/leaderboard/TopThreePodium';
import { UserRankCard } from '../../components/leaderboard/UserRankCard';
import { LeaderboardTab, LeaderboardUser } from '../../types/leaderboard.types';

// Mock data (replace with API calls when backend is hooked up)
const MOCK_CURRENT_USER: LeaderboardUser = {
  userId: 'me',
  username: 'aurawarrior',
  displayName: 'Aura Warrior',
  avatarUrl: null,
  country: 'US',
  city: 'NY',
  points: 12500,
  experience: 5000,
  rank: 42,
  previousRank: 45,
};

const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { userId: '1', username: 'alex_fitness', displayName: 'Alex F', avatarUrl: null, country: 'US', city: null, points: 55000, experience: 20000, rank: 1, previousRank: 1 },
  { userId: '2', username: 'sarah_runs', displayName: 'Sarah Runs', avatarUrl: null, country: 'UK', city: null, points: 48000, experience: 18000, rank: 2, previousRank: 3 },
  { userId: '3', username: 'mike_lifts', displayName: 'Mike L', avatarUrl: null, country: 'CA', city: null, points: 45000, experience: 17500, rank: 3, previousRank: 2 },
  { userId: '4', username: 'jessica_fit', displayName: 'Jess Fit', avatarUrl: null, country: 'AU', city: null, points: 40000, experience: 15000, rank: 4, previousRank: 4 },
  { userId: '5', username: 'david_gym', displayName: 'David G', avatarUrl: null, country: 'US', city: null, points: 38000, experience: 14000, rank: 5, previousRank: 6 },
  { userId: '6', username: 'emma_yoga', displayName: 'Emma Y', avatarUrl: null, country: 'DE', city: null, points: 35000, experience: 13500, rank: 6, previousRank: 5 },
  { userId: '7', username: 'chris_crossfit', displayName: 'Chris C', avatarUrl: null, country: 'US', city: null, points: 30000, experience: 12000, rank: 7, previousRank: 8 },
];

export const LeaderboardScreen = () => {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('GLOBAL');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [entries, setEntries] = useState<LeaderboardUser[]>([]);
  const [userRank, setUserRank] = useState<LeaderboardUser | null>(null);

  const loadLeaderboard = useCallback(async () => {
    // TODO: Connect to backend API based on activeTab
    // e.g. api.get(`/v1/leaderboards/${activeTab.toLowerCase()}?period=all-time`)
    
    // Simulating API call
    setTimeout(() => {
      setEntries(MOCK_LEADERBOARD);
      setUserRank(MOCK_CURRENT_USER);
      setLoading(false);
      setRefreshing(false);
    }, 800);
  }, [activeTab]);

  useEffect(() => {
    setLoading(true);
    loadLeaderboard();
  }, [loadLeaderboard]);

  const onRefresh = () => {
    setRefreshing(true);
    loadLeaderboard();
  };

  const topThree = entries.slice(0, 3);
  const restOfEntries = entries.slice(3);

  const renderTab = (tab: LeaderboardTab, label: string) => {
    const isActive = activeTab === tab;
    return (
      <TouchableOpacity
        onPress={() => setActiveTab(tab)}
        className={`flex-1 py-3 items-center border-b-2 ${
          isActive ? 'border-aura-primary' : 'border-transparent'
        }`}
      >
        <Text className={`font-bold ${isActive ? 'text-aura-primaryLight' : 'text-gray-500'}`}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark relative">
      {/* Header Tabs */}
      <View className="flex-row px-4 mt-2 mb-4 border-b border-aura-border">
        {renderTab('GLOBAL', 'Global')}
        {renderTab('COUNTRY', 'Country')}
        {renderTab('FRIENDS', 'Friends')}
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#8b5cf6" />
        </View>
      ) : (
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8b5cf6" />
          }
        >
          {entries.length > 0 ? (
            <>
              {/* Podium Section */}
              <View className="pt-4 pb-8">
                <TopThreePodium topThree={topThree} />
              </View>

              {/* List Section */}
              <View className="px-4 pb-32">
                {restOfEntries.map((user) => (
                  <RankingListItem
                    key={user.userId}
                    user={user}
                    isCurrentUser={user.userId === MOCK_CURRENT_USER.userId}
                  />
                ))}
              </View>
            </>
          ) : (
            <View className="flex-1 items-center justify-center pt-20">
              <Text className="text-4xl mb-4">🏆</Text>
              <Text className="text-aura-light text-lg font-bold">No Rankings Yet</Text>
              <Text className="text-gray-400 text-sm text-center mt-2 px-8">
                Complete missions and battles to earn Aura Points and climb the leaderboard!
              </Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* Sticky Bottom Rank Card */}
      {!loading && userRank && <UserRankCard userRank={userRank} />}
    </SafeAreaView>
  );
};
