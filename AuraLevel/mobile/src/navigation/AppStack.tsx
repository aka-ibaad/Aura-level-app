import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

export type AppStackParamList = {
  Dashboard: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

// Dummy Dashboard for now
const DashboardScreen = () => (
  <View className="flex-1 bg-aura-dark items-center justify-center">
    <Text className="text-aura-light text-2xl font-bold">Dashboard</Text>
    <Text className="text-aura-primaryLight mt-2">You are logged in!</Text>
  </View>
);

export const AppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0a0a0a' } }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
};
