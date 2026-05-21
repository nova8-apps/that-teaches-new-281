import React, { useState } from 'react';
import { ScrollView, View, Pressable, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ArrowLeft, Play, ChevronDown, ChevronUp, CheckCircle, Lock } from 'lucide-react-native';
import { useAppStore } from '@/lib/store';
import { colors, spacing, radius } from '@/lib/theme';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function MoveDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const moves = useAppStore(s => s.moves);
  const move = moves.find(m => m.id === id);

  const [stepsExpanded, setStepsExpanded] = useState(false);
  const [mistakesExpanded, setMistakesExpanded] = useState(false);

  if (!move) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={[]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Video Player */}
        <View style={{ position: 'relative', height: 300 }}>
          <Image
            source={{ uri: move.videoThumbnail }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.4)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Pressable
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityLabel="Button">
              <Play size={32} color={colors.textPrimary} fill={colors.textPrimary} />
            </Pressable>
          </View>

          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            style={{
              position: 'absolute',
              top: insets.top + spacing.md,
              left: spacing.lg,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(0,0,0,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityLabel="Button">
            <ArrowLeft size={24} color={colors.textPrimary} />
          </Pressable>

          {move.isPremium && (
            <View
              style={{
                position: 'absolute',
                top: insets.top + spacing.md,
                right: spacing.lg,
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: 'rgba(0,0,0,0.6)',
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
                borderRadius: radius.sm,
              }}
            >
              <Lock size={14} color={colors.primary} style={{ marginRight: 4 }} />
              <Text style={{ fontSize: 12, fontFamily: 'Inter_600SemiBold', color: colors.primary }}>
                Pro
              </Text>
            </View>
          )}
        </View>

        {/* Move Info */}
        <View style={{ padding: spacing.lg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
            <View
              style={{
                backgroundColor: colors.primaryAlpha15,
                paddingHorizontal: spacing.md,
                paddingVertical: 6,
                borderRadius: radius.sm,
                marginRight: spacing.sm,
              }}
            >
              <Text style={{ fontSize: 12, fontFamily: 'Inter_600SemiBold', color: colors.primary }}>
                {move.category}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.surfaceElevated,
                paddingHorizontal: spacing.md,
                paddingVertical: 6,
                borderRadius: radius.sm,
                marginRight: spacing.sm,
              }}
            >
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                {move.difficulty}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.surfaceElevated,
                paddingHorizontal: spacing.md,
                paddingVertical: 6,
                borderRadius: radius.sm,
              }}
            >
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                {move.estimatedTime}
              </Text>
            </View>
          </View>

          <Heading style={{ fontSize: 28, fontFamily: 'Inter_700Bold', color: colors.textPrimary, marginBottom: spacing.md }}>
            {move.name}
          </Heading>

          <Text style={{ fontSize: 16, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing.lg }}>
            {move.description}
          </Text>

          {move.equipment && (
            <View style={{ marginBottom: spacing.lg }}>
              <Text style={{ fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginBottom: spacing.sm }}>
                Equipment Needed
              </Text>
              <Text style={{ fontSize: 15, color: colors.textSecondary }}>
                {move.equipment}
              </Text>
            </View>
          )}

          {/* Step by Step Section */}
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.lg,
              padding: spacing.lg,
              marginBottom: spacing.lg,
            }}
          >
            <Pressable
              onPress={() => setStepsExpanded(!stepsExpanded)}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Heading style={{ fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
                Step by Step
              </Heading>
              {stepsExpanded ? (
                <ChevronUp size={24} color={colors.textSecondary} />
              ) : (
                <ChevronDown size={24} color={colors.textSecondary} />
              )}
            </Pressable>

            {stepsExpanded && (
              <Animated.View entering={FadeIn.duration(300)} style={{ marginTop: spacing.lg }}>
                {move.steps.map((step, idx) => (
                  <View key={step.number} style={{ marginBottom: idx < move.steps.length - 1 ? spacing.lg : 0 }}>
                    <View style={{ flexDirection: 'row', marginBottom: spacing.sm }}>
                      <View
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: colors.primaryAlpha15,
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: spacing.md,
                        }}
                      >
                        <Text style={{ fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.primary }}>
                          {step.number}
                        </Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginBottom: 4 }}>
                          {step.title}
                        </Text>
                        <Text style={{ fontSize: 14, color: colors.textSecondary, lineHeight: 20 }}>
                          {step.description}
                        </Text>
                      </View>
                    </View>
                    <Image
                      source={{ uri: step.image }}
                      style={{ width: '100%', height: 120, borderRadius: radius.md, marginTop: spacing.sm }}
                      resizeMode="cover"
                    />
                  </View>
                ))}
              </Animated.View>
            )}
          </View>

          {/* Common Mistakes Section */}
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.lg,
              padding: spacing.lg,
              marginBottom: spacing.xxl,
            }}
          >
            <Pressable
              onPress={() => setMistakesExpanded(!mistakesExpanded)}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Heading style={{ fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
                Common Mistakes
              </Heading>
              {mistakesExpanded ? (
                <ChevronUp size={24} color={colors.textSecondary} />
              ) : (
                <ChevronDown size={24} color={colors.textSecondary} />
              )}
            </Pressable>

            {mistakesExpanded && (
              <Animated.View entering={FadeIn.duration(300)} style={{ marginTop: spacing.lg, gap: spacing.md }}>
                {move.commonMistakes.map((mistake, idx) => (
                  <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                    <View
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: colors.primary,
                        marginTop: 8,
                        marginRight: spacing.md,
                      }}
                    />
                    <Text style={{ flex: 1, fontSize: 15, color: colors.textSecondary, lineHeight: 22 }}>
                      {mistake}
                    </Text>
                  </View>
                ))}
              </Animated.View>
            )}
          </View>

          {/* Log Practice Button */}
          <Pressable
            onPress={() => router.push('/practice-log')}
            style={{
              backgroundColor: colors.primary,
              paddingVertical: spacing.lg,
              borderRadius: radius.md,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: insets.bottom + spacing.xl,
            }}
          >
            <CheckCircle size={20} color={colors.textPrimary} style={{ marginRight: spacing.sm }} />
            <Text style={{ fontSize: 17, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
              Log Practice Session
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
