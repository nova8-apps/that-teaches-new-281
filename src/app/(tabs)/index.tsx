import React from 'react';
import { ScrollView, View, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Play, BookOpen, CheckCircle, Flame } from 'lucide-react-native';
import { useAppStore } from '@/lib/store';
import { colors, spacing, radius } from '@/lib/theme';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const todaysMoveId = useAppStore(s => s.todaysMoveId);
  const moves = useAppStore(s => s.moves);
  const currentStreak = useAppStore(s => s.currentStreak);

  const todaysMove = moves.find(m => m.id === todaysMoveId);
  const pastMoves = moves.filter(m => m.id !== todaysMoveId).slice(0, 7);

  if (!todaysMove) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.lg }}>
          <Text style={{ fontSize: 16, color: colors.textSecondary, marginBottom: 4 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
          <Heading style={{ fontSize: 28, fontFamily: 'Inter_700Bold', color: colors.textPrimary }}>
            Today's Move
          </Heading>
        </View>

        {/* Hero Move Card */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Pressable
            onPress={() => router.push(`/move/${todaysMove.id}`)}
            style={{
              marginHorizontal: spacing.lg,
              borderRadius: radius.lg,
              backgroundColor: colors.surface,
              overflow: 'hidden',
              marginBottom: spacing.xl,
            }}
          >
            {/* Video Thumbnail */}
            <Image
              source={{ uri: todaysMove.videoThumbnail }}
              style={{ width: '100%', height: 240 }}
              resizeMode="cover"
            />
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.3)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={28} color={colors.textPrimary} fill={colors.textPrimary} />
              </View>
            </View>

            {/* Move Info */}
            <View style={{ padding: spacing.lg }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm }}>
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
                    {todaysMove.difficulty}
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
                    {todaysMove.estimatedTime}
                  </Text>
                </View>
              </View>

              <Heading style={{ fontSize: 22, fontFamily: 'Inter_700Bold', color: colors.textPrimary, marginBottom: spacing.sm }}>
                {todaysMove.name}
              </Heading>
              <Text style={{ fontSize: 15, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing.lg }}>
                {todaysMove.description}
              </Text>

              {/* Action Buttons */}
              <View style={{ gap: spacing.md }}>
                <Pressable
                  onPress={() => router.push(`/move/${todaysMove.id}`)}
                  style={{
                    backgroundColor: colors.primary,
                    paddingVertical: spacing.md,
                    borderRadius: radius.md,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityLabel="Button">
                  <Play size={18} color={colors.textPrimary} style={{ marginRight: spacing.sm }} />
                  <Text style={{ fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
                    Watch Full Tutorial
                  </Text>
                </Pressable>

                <View style={{ flexDirection: 'row', gap: spacing.md }}>
                  <Pressable
                    onPress={() => router.push(`/move/${todaysMove.id}`)}
                    style={{
                      flex: 1,
                      backgroundColor: colors.surfaceElevated,
                      paddingVertical: spacing.md,
                      borderRadius: radius.md,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <BookOpen size={18} color={colors.textPrimary} style={{ marginRight: spacing.sm }} />
                    <Text style={{ fontSize: 15, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
                      View Steps
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => router.push('/practice-log')}
                    style={{
                      flex: 1,
                      backgroundColor: colors.surfaceElevated,
                      paddingVertical: spacing.md,
                      borderRadius: radius.md,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckCircle size={18} color={colors.textPrimary} style={{ marginRight: spacing.sm }} />
                    <Text style={{ fontSize: 15, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary }}>
                      Log Practice
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Pressable>
        </Animated.View>

        {/* Streak Counter */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <View
            style={{
              marginHorizontal: spacing.lg,
              padding: spacing.lg,
              borderRadius: radius.lg,
              backgroundColor: colors.surface,
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: spacing.xl,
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
            <View style={{ flex: 1 }}>
              <Heading style={{ fontSize: 32, fontFamily: 'Inter_800ExtraBold', color: colors.textPrimary, letterSpacing: -1 }}>
                {currentStreak}
              </Heading>
              <Text style={{ fontSize: 15, color: colors.textSecondary, marginTop: 2 }}>
                day streak
              </Text>
            </View>
            <Text style={{ fontSize: 13, color: colors.textSecondary }}>
              Keep it up! 🔥
            </Text>
          </View>
        </Animated.View>

        {/* Past Moves Carousel */}
        <View style={{ paddingLeft: spacing.lg, marginBottom: spacing.xl }}>
          <Heading style={{ fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginBottom: spacing.md }}>
            Past Moves
          </Heading>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: spacing.lg, gap: spacing.md }}
          >
            {pastMoves.map((move, idx) => (
              <Animated.View key={move.id} entering={FadeInDown.delay(300 + idx * 50)}>
                <Pressable
                  onPress={() => router.push(`/move/${move.id}`)}
                  style={{
                    width: 160,
                    borderRadius: radius.md,
                    backgroundColor: colors.surface,
                    overflow: 'hidden',
                  }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityLabel="Button">
                  <Image
                    source={{ uri: move.videoThumbnail }}
                    style={{ width: '100%', height: 100 }}
                    resizeMode="cover"
                  />
                  <View style={{ padding: spacing.md }}>
                    <Text style={{ fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginBottom: 4 }}>
                      {move.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                      {new Date(move.dateUnlocked).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </Text>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
