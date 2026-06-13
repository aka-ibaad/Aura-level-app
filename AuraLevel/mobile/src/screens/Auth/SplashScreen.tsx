import React, { useEffect } from 'react';
import { View, Text, Animated } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

export const SplashScreen = ({ navigation }: Props) => {
  const opacity = new Animated.Value(0);
  const scale = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      })
    ]).start(() => {
      setTimeout(() => {
        navigation.replace('Welcome');
      }, 1500);
    });
  }, []);

  return (
    <View className="flex-1 bg-aura-dark items-center justify-center">
      <Animated.View style={{ opacity, transform: [{ scale }] }} className="items-center">
        {/* Mocking a neon aura logo with View/Text since we don't have an asset yet */}
        <View className="w-32 h-32 rounded-full border-4 border-aura-primary items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.5)]">
          <Text className="text-4xl font-bold text-aura-light tracking-widest shadow-[0_0_10px_rgba(255,255,255,0.8)]">AL</Text>
        </View>
        <Text className="text-3xl font-bold text-aura-light mt-6 tracking-widest">AURA LEVEL</Text>
        <Text className="text-aura-primaryLight mt-2 text-sm uppercase tracking-widest font-medium">Elevate Your Fitness</Text>
      </Animated.View>
    </View>
  );
};
