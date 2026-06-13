import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { LinearGradient } from 'expo-linear-gradient';
import { MockAuthService } from '../../services/mockAuth';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setIsLoading(true);
    
    try {
      // Use mock auth for now
      const response: any = await MockAuthService.loginWithEmail(email, password);
      await setAuth(response.user, response.accessToken, response.refreshToken);
      // Navigation is handled automatically by RootNavigator because 'user' state changes
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 px-6 justify-center"
      >
        <TouchableOpacity 
          className="absolute top-12 left-6 z-10 w-10 h-10 rounded-full bg-aura-card border border-aura-border items-center justify-center"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-aura-light text-xl">←</Text>
        </TouchableOpacity>

        <View className="mb-10 mt-12">
          <Text className="text-3xl font-bold text-aura-light mb-2">Welcome Back</Text>
          <Text className="text-gray-400 text-base">Enter your details to sign in.</Text>
        </View>

        {error ? (
          <View className="bg-red-500/20 border border-red-500/50 p-3 rounded-lg mb-6">
            <Text className="text-red-400 text-sm text-center">{error}</Text>
          </View>
        ) : null}

        <View className="space-y-4">
          <View>
            <Text className="text-gray-400 text-sm mb-1 ml-1">Email</Text>
            <TextInput
              className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
              placeholder="Enter your email"
              placeholderTextColor="#6b7280"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={{ marginTop: 16 }}>
            <Text className="text-gray-400 text-sm mb-1 ml-1">Password</Text>
            <TextInput
              className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
              placeholder="Enter your password"
              placeholderTextColor="#6b7280"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
          
          <TouchableOpacity className="self-end mt-2">
            <Text className="text-aura-primaryLight text-sm font-medium">Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-10 space-y-4">
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={handleLogin}
            disabled={isLoading}
            className="w-full rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.3)]"
          >
            <LinearGradient
              colors={['#8b5cf6', '#6d28d9']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-full py-4 items-center justify-center flex-row"
            >
              {isLoading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text className="text-white text-lg font-bold tracking-wide">Sign In</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <View className="flex-row items-center justify-center mt-6">
            <Text className="text-gray-400">Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Registration')}>
              <Text className="text-aura-primaryLight font-bold">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
