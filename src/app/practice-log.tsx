import React from 'react';
import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { CheckCircle, Flame, ArrowRight } from 'lucide-react-native';
import { useAppStore } from '@/lib/store';
import { colors, spacing, radius } from '@/lib/theme';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

export default function PracticeLogScreen() {
  const router = useRouter();
  const todaysMoveId = useAppStore(s => s.todaysMoveId);
  const logPractice = useAppStore(s => s.logPractice);
  const currentStreak = useAppStore(s => s.currentStreak);

  const handleLogPractice = () => {
    logPractice(todaysMoveId);
    // Show success for a moment, then navigate back
    setTimeout(() => {
      router.back();
    }, 1500);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: spacing.xl }}>
        {/* Success Icon */}
        <Animated.View entering={ZoomIn.delay(100).springify()}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: colors.primaryAlpha15,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: spacing.xxl,
            }}
          >
            <CheckCircle size={64} color={colors.primary} />
          </View>
        </Animated.View>

        {/* Message */}
        <Animated.View entering={FadeIn.delay(300)} style={{ alignItems: 'center', marginBottom: spacing.xxl }}>
          <Heading
            style={{
              fontSize: 32,
              fontFamily: 'Inter_700Bold',
              color: colors.textPrimary,
              textAlign: 'center',
              marginBottom: spacing.md,
            }}
          >
            Great Work!
          </Heading>
          <Text
            style={{
              fontSize: 17,
              color: colors.textSecondary,
              textAlign: 'center',
              lineHeight: 26,
            }}
          >
            You've practiced {currentStreak + 1} days straight. Keep the momentum going!
          </Text>
        </Animated.View>

        {/* Streak Counter */}
        <Animated.View entering={FadeIn.delay(400)}>
          <View
            style={{
              padding: spacing.xl,
              borderRadius: radius.lg,
              backgroundColor: colors.surface,
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: spacing.xxl,
            }}
          >
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: colors.primaryAlpha15,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: spacing.lg,
              }}
            >
              <Flame size={28} color={colors.primary} />
            </View>
            <View>
              <Heading style={{ fontSize: 36, fontFamily: 'Inter_800ExtraBold', color: colors.textPrimary, letterSpacing: -1.5 }}>
                {currentStreak + 1}
              </Heading>
              <Text style={{ fontSize: 14, color: colors.textSecondary }}>
                Day Streak
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Actions */}
        <View style={{ width: '100%', gap: spacing.md }}>
          <Pressable
            onPress={handleLogPractice}
            style={{
              backgroundColor: colors.primary,
              paddingVertical: spacing.lg,
              borderRadius: radius.md,
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 17, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
              Confirm Practice
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.back()}
            style={{
              backgroundColor: colors.surface,
              paddingVertical: spacing.lg,
              borderRadius: radius.md,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginRight: spacing.sm }}>
              Back to Dashboard
            </Text>
            <ArrowRight size={18} color={colors.textPrimary} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
