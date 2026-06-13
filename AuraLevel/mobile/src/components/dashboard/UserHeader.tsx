import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

interface UserHeaderProps {
  username: string;
  avatarUrl?: string;
  onProfilePress?: () => void;
}

export const UserHeader = ({ username, avatarUrl, onProfilePress }: UserHeaderProps) => {
  return (
    <View className="flex-row items-center justify-between mb-6 px-1 mt-4">
      <View className="flex-row items-center">
        <TouchableOpacity onPress={onProfilePress} className="mr-4">
          <View className="w-14 h-14 rounded-full border-2 border-aura-primary p-0.5">
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} className="w-full h-full rounded-full" />
            ) : (
              <View className="w-full h-full rounded-full bg-aura-card items-center justify-center">
                <Text className="text-aura-light text-xl font-bold">{username.charAt(0).toUpperCase()}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
        <View>
          <Text className="text-gray-400 text-sm">Welcome back,</Text>
          <Text className="text-aura-light text-2xl font-bold">{username}</Text>
        </View>
      </View>
      <TouchableOpacity className="w-10 h-10 rounded-full bg-aura-card border border-aura-border items-center justify-center">
        {/* Placeholder for Notifications/Settings icon */}
        <Text className="text-aura-primaryLight">🔔</Text>
      </TouchableOpacity>
    </View>
  );
};
