import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import { MissionRewardBadge } from './MissionRewardBadge';

interface MissionCompletionModalProps {
  visible: boolean;
  missionTitle: string;
  pointsReward: number;
  experienceReward: number;
  onClose: () => void;
}

export const MissionCompletionModal = ({
  visible,
  missionTitle,
  pointsReward,
  experienceReward,
  onClose,
}: MissionCompletionModalProps) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    if (visible) {
      // Reset
      scaleAnim.setValue(0);
      rotateAnim.setValue(0);
      fadeAnim.setValue(0);
      translateYAnim.setValue(40);

      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnim, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.loop(
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 3000,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ),
      ]).start();
    }
  }, [visible]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/70 items-center justify-center px-6">
        <Animated.View
          style={{
            transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
            opacity: fadeAnim,
          }}
          className="w-full bg-aura-card border border-violet-500/40 rounded-3xl p-8 items-center overflow-hidden"
        >
          {/* Decorative rotating ring */}
          <Animated.View
            style={{ transform: [{ rotate: spin }] }}
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-2 border-violet-500/20"
          />
          <Animated.View
            style={{ transform: [{ rotate: spin }] }}
            className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full border border-aura-primary/20"
          />

          {/* Trophy / Checkmark */}
          <View className="w-20 h-20 rounded-full bg-violet-900/50 items-center justify-center mb-4 border-2 border-violet-400/40">
            <Text style={{ fontSize: 40 }}>🏆</Text>
          </View>

          <Text className="text-green-400 font-bold uppercase tracking-widest text-sm mb-1">
            Mission Complete!
          </Text>
          <Text className="text-aura-light text-xl font-bold text-center mb-2">
            {missionTitle}
          </Text>
          <Text className="text-gray-400 text-sm text-center mb-6">
            You crushed it! Your rewards have been added to your Aura.
          </Text>

          <MissionRewardBadge
            points={pointsReward}
            xp={experienceReward}
            size="lg"
          />

          <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.8}
            className="mt-8 w-full bg-aura-primary rounded-2xl py-4 items-center"
          >
            <Text className="text-white font-bold text-base">Collect Rewards ✓</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};
