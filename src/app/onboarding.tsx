import React, { useState } from 'react';
import { View, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Zap, Target, Award } from 'lucide-react-native';
import { useAppStore } from '@/lib/store';
import { colors, spacing, radius } from '@/lib/theme';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import type { SkillLevel } from '@/lib/demo-data';

const { width } = Dimensions.get('window');

const slides = [
  {
    icon: Zap,
    title: 'Master New Skills Daily',
    description: "Learn a new soccer move every morning. From basics to advanced tricks, we've got you covered.",
  },
  {
    icon: Target,
    title: 'Track Your Progress',
    description: 'Log your practice sessions, maintain your streak, and see yourself improve week by week.',
  },
  {
    icon: Award,
    title: 'Level Up Your Game',
    description: 'Step-by-step breakdowns, common mistakes, and pro tips to perfect every technique.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel | null>(null);

  const setOnboardingComplete = useAppStore(s => s.setOnboardingComplete);
  const setSkillLevel = useAppStore(s => s.setSkillLevel);

  const isLastSlide = currentSlide === slides.length - 1;
  const slide = slides[currentSlide];
  const Icon = slide.icon;

  const handleNext = () => {
    if (isLastSlide) {
      if (selectedLevel) {
        setSkillLevel(selectedLevel);
        setOnboardingComplete(true);
        router.replace('/(tabs)');
      }
    } else {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const canProceed = !isLastSlide || selectedLevel !== null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, paddingHorizontal: spacing.xl }}>
        {/* Skip button */}
        {!isLastSlide && (
          <View style={{ alignItems: 'flex-end', paddingVertical: spacing.lg }}>
            <Pressable onPress={() => setCurrentSlide(slides.length - 1)}>
              <Text style={{ fontSize: 15, color: colors.textSecondary }}>Skip</Text>
            </Pressable>
          </View>
        )}

        {/* Content */}
        <Animated.View
          key={currentSlide}
          entering={FadeIn.duration(400)}
          exiting={FadeOut.duration(200)}
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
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
            <Icon size={56} color={colors.primary} />
          </View>

          <Heading
            style={{
              fontSize: 32,
              fontFamily: 'Inter_700Bold',
              color: colors.textPrimary,
              textAlign: 'center',
              marginBottom: spacing.lg,
            }}
          >
            {slide.title}
          </Heading>

          <Text
            style={{
              fontSize: 17,
              color: colors.textSecondary,
              textAlign: 'center',
              lineHeight: 26,
              paddingHorizontal: spacing.lg,
              marginBottom: spacing.xxl,
            }}
          >
            {slide.description}
          </Text>

          {/* Skill Level Selection (on last slide) */}
          {isLastSlide && (
            <View style={{ width: '100%', gap: spacing.md, marginTop: spacing.lg }}>
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: 'Inter_600SemiBold',
                  color: colors.textPrimary,
                  textAlign: 'center',
                  marginBottom: spacing.sm,
                }}
              >
                Select Your Skill Level
              </Text>
              {(['Beginner', 'Intermediate', 'Advanced'] as SkillLevel[]).map((level) => (
                <Pressable
                  key={level}
                  onPress={() => setSelectedLevel(level)}
                  style={{
                    paddingVertical: spacing.lg,
                    paddingHorizontal: spacing.lg,
                    borderRadius: radius.md,
                    backgroundColor: selectedLevel === level ? colors.primary : colors.surface,
                    borderWidth: 2,
                    borderColor: selectedLevel === level ? colors.primary : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: 'Inter_600SemiBold',
                      color: selectedLevel === level ? colors.textPrimary : colors.textSecondary,
                      textAlign: 'center',
                    }}
                  >
                    {level}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </Animated.View>

        {/* Footer */}
        <View style={{ paddingBottom: spacing.xl }}>
          {/* Page Indicators */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginBottom: spacing.xl }}>
            {slides.map((_, idx) => (
              <View
                key={idx}
                style={{
                  width: currentSlide === idx ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: currentSlide === idx ? colors.primary : colors.surfaceElevated,
                }}
              />
            ))}
          </View>

          {/* Next Button */}
          <Pressable
            onPress={handleNext}
            disabled={!canProceed}
            style={{
              backgroundColor: canProceed ? colors.primary : colors.surfaceElevated,
              paddingVertical: spacing.lg,
              borderRadius: radius.md,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 17,
                fontFamily: 'Inter_600SemiBold',
                color: canProceed ? colors.textPrimary : colors.textTertiary,
              }}
            >
              {isLastSlide ? 'Get Started' : 'Next'}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
