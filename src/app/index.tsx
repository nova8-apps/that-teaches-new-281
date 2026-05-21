import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useAppStore } from '@/lib/store';

export default function IndexScreen() {
  const router = useRouter();
  const onboardingComplete = useAppStore(s => s.onboardingComplete);

  useEffect(() => {
    // Route to appropriate screen based on onboarding status
    if (onboardingComplete) {
      router.replace('/(tabs)');
    } else {
      router.replace('/onboarding');
    }
  }, [onboardingComplete, router]);

  return <View className="flex-1 bg-[#0F0F0F]" />;
}
