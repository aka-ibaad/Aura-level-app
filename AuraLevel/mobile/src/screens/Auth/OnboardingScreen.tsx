import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export const OnboardingScreen = ({ navigation }: Props) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [goal, setGoal] = useState('');
  
  const { setAuth } = useAuthStore();

  const handleComplete = async () => {
    // In a real app, send profile data to backend
    // Then log the user in to trigger RootNavigator state switch
    await setAuth(
      { id: '123', email: 'test@test.com', username: 'testuser', role: 'USER', firebaseUid: 'uid' },
      'mock_access',
      'mock_refresh'
    );
  };

  const renderStep1 = () => (
    <View className="space-y-6">
      <View>
        <Text className="text-gray-400 text-sm mb-1 ml-1">Full Name</Text>
        <TextInput
          className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
          placeholder="What should we call you?"
          placeholderTextColor="#6b7280"
          value={name}
          onChangeText={setName}
        />
      </View>
      <View>
        <Text className="text-gray-400 text-sm mb-1 ml-1">Age</Text>
        <TextInput
          className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
          placeholder="Your age"
          placeholderTextColor="#6b7280"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View className="space-y-6">
      <View className="flex-row space-x-4">
        <View className="flex-1 mr-2">
          <Text className="text-gray-400 text-sm mb-1 ml-1">Height (cm)</Text>
          <TextInput
            className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
            placeholder="175"
            placeholderTextColor="#6b7280"
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
          />
        </View>
        <View className="flex-1 ml-2">
          <Text className="text-gray-400 text-sm mb-1 ml-1">Weight (kg)</Text>
          <TextInput
            className="w-full bg-aura-card border border-aura-border rounded-xl px-4 py-4 text-aura-light focus:border-aura-primary"
            placeholder="70"
            placeholderTextColor="#6b7280"
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
          />
        </View>
      </View>
      <View>
        <Text className="text-gray-400 text-sm mb-1 ml-1">Primary Goal</Text>
        <View className="flex-row flex-wrap mt-2">
          {['Weight Loss', 'Muscle Gain', 'Endurance', 'General Fitness'].map((g) => (
            <TouchableOpacity 
              key={g} 
              onPress={() => setGoal(g)}
              className={`mr-3 mb-3 px-4 py-2 rounded-full border ${goal === g ? 'border-aura-primary bg-aura-primary/20' : 'border-aura-border bg-aura-card'}`}
            >
              <Text className={goal === g ? 'text-aura-primaryLight font-bold' : 'text-gray-400'}>{g}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }} className="flex-1 bg-aura-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40, flexGrow: 1, justifyContent: 'center' }}>
          
          {/* Progress Indicators */}
          <View className="flex-row justify-center space-x-2 mb-10">
            <View className={`h-2 w-10 rounded-full ${step >= 1 ? 'bg-aura-primary' : 'bg-aura-border'}`} />
            <View className={`h-2 w-10 rounded-full ${step >= 2 ? 'bg-aura-primary' : 'bg-aura-border'}`} />
          </View>

          <View className="mb-10">
            <Text className="text-3xl font-bold text-aura-light mb-2">
              {step === 1 ? "Let's get personal" : "Define your goals"}
            </Text>
            <Text className="text-gray-400 text-base">
              {step === 1 ? "Help us customize your experience." : "We'll tailor your missions accordingly."}
            </Text>
          </View>

          {step === 1 ? renderStep1() : renderStep2()}

          <View className="mt-12 flex-row justify-between">
            {step === 2 ? (
              <TouchableOpacity 
                onPress={() => setStep(1)}
                className="w-[45%] py-4 items-center rounded-2xl border border-aura-border bg-aura-card"
              >
                <Text className="text-aura-light font-bold">Back</Text>
              </TouchableOpacity>
            ) : <View className="w-[45%]" />}

            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => step === 1 ? setStep(2) : handleComplete()}
              className={`${step === 2 ? 'w-[45%]' : 'w-full'} rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.3)]`}
            >
              <LinearGradient
                colors={['#8b5cf6', '#6d28d9']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="w-full py-4 items-center justify-center"
              >
                <Text className="text-white text-lg font-bold">{step === 1 ? 'Continue' : 'Complete'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
