import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;
const { width } = Dimensions.get('window');

export const WelcomeScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark">
      {/* Decorative Neon Blurs */}
      <View className="absolute top-0 -left-20 w-64 h-64 bg-aura-primary rounded-full opacity-20 blur-3xl" />
      <View className="absolute bottom-0 -right-20 w-64 h-64 bg-aura-secondary rounded-full opacity-20 blur-3xl" />

      <View className="flex-1 justify-center items-center px-6">
        <View className="mb-12 items-center">
          <View className="w-24 h-24 rounded-full border-2 border-aura-primary items-center justify-center mb-6 shadow-[0_0_20px_rgba(139,92,246,0.3)] bg-aura-card">
            <Text className="text-3xl font-bold text-aura-light">AL</Text>
          </View>
          <Text className="text-4xl font-extrabold text-aura-light text-center mb-4">
            Welcome to <Text className="text-aura-primaryLight">Aura Level</Text>
          </Text>
          <Text className="text-base text-gray-400 text-center px-4 leading-6">
            Gamify your fitness journey. Complete missions, level up, and conquer the leaderboards.
          </Text>
        </View>

        <View className="w-full space-y-4">
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Registration')}
            className="w-full rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.5)]"
          >
            <LinearGradient
              colors={['#8b5cf6', '#6d28d9']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-full py-4 items-center"
            >
              <Text className="text-white text-lg font-bold tracking-wide">Get Started</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Login')}
            className="w-full py-4 items-center rounded-2xl border border-aura-border bg-aura-card"
            style={{ marginTop: 16 }}
          >
            <Text className="text-aura-light text-lg font-bold tracking-wide">I already have an account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
