import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SoccerMove, PracticeLog, SkillLevel, DEMO_MOVES, DEMO_PRACTICE_LOGS } from './demo-data';

interface AppState {
  // User settings
  skillLevel: SkillLevel;
  setSkillLevel: (level: SkillLevel) => void;
  notificationTime: string;
  setNotificationTime: (time: string) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  onboardingComplete: boolean;
  setOnboardingComplete: (complete: boolean) => void;

  // Moves data
  moves: SoccerMove[];
  todaysMoveId: string;

  // Practice logs
  practiceLogs: PracticeLog[];
  logPractice: (moveId: string, videoUrl?: string) => void;

  // Stats
  currentStreak: number;
  totalMovesLearned: number;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial settings
      skillLevel: 'Intermediate',
      setSkillLevel: (level) => set({ skillLevel: level }),
      notificationTime: '7:00 AM',
      setNotificationTime: (time) => set({ notificationTime: time }),
      notificationsEnabled: true,
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      onboardingComplete: false,
      setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),

      // Moves
      moves: DEMO_MOVES,
      todaysMoveId: DEMO_MOVES[0].id,

      // Practice logs
      practiceLogs: DEMO_PRACTICE_LOGS,
      logPractice: (moveId, videoUrl) => {
        const newLog: PracticeLog = {
          id: Date.now().toString(),
          moveId,
          date: new Date().toISOString(),
          completed: true,
          videoUrl,
        };
        set((state) => ({
          practiceLogs: [newLog, ...state.practiceLogs],
        }));

        // Update streak and total
        const logs = [newLog, ...get().practiceLogs];
        const streak = calculateStreak(logs);
        const uniqueMoves = new Set(logs.map(l => l.moveId)).size;
        set({ currentStreak: streak, totalMovesLearned: uniqueMoves });
      },

      // Stats
      currentStreak: calculateStreak(DEMO_PRACTICE_LOGS),
      totalMovesLearned: new Set(DEMO_PRACTICE_LOGS.map(l => l.moveId)).size,
    }),
    {
      name: 'soccer-app-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

function calculateStreak(logs: PracticeLog[]): number {
  if (logs.length === 0) return 0;

  const sortedLogs = [...logs].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const log of sortedLogs) {
    const logDate = new Date(log.date);
    logDate.setHours(0, 0, 0, 0);

    const dayDiff = Math.floor((currentDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));

    if (dayDiff === streak) {
      streak++;
    } else if (dayDiff > streak) {
      break;
    }
  }

  return streak;
}
