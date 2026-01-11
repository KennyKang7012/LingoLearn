import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress } from '../types';

interface ProgressState {
    progress: UserProgress;
}

interface ProgressActions {
    incrementStreak: () => void;
    addXP: (amount: number) => void;
    markWordLearned: (wordId: string) => void;
    saveQuizResult: (score: number) => void;
    setDailyGoal: (goal: number) => void;
}

const initialProgress: UserProgress = {
    streak: 0,
    totalLearned: 0,
    dailyGoal: 10,
    lastLogin: new Date().toISOString(),
    dailyStats: {},
    badges: [],
};

const getTodayISO = () => new Date().toISOString().split('T')[0];

export const useProgressStore = create<ProgressState & ProgressActions>()(
    persist(
        (set, get) => ({
            progress: initialProgress,

            incrementStreak: () => set((state) => {
                const today = getTodayISO();
                const lastLoginDate = state.progress.lastLogin.split('T')[0];
                if (today === lastLoginDate) return state; // Already logged/streaked today (simplified)

                // Simple streak logic: if last login was yesterday, increment. Else reset to 1.
                // For prototype, just increment.
                return {
                    progress: {
                        ...state.progress,
                        streak: state.progress.streak + 1,
                        lastLogin: new Date().toISOString(),
                    }
                };
            }),

            addXP: (amount) => set((state) => {
                const today = getTodayISO();
                const currentStats = state.progress.dailyStats[today] || { date: today, xp: 0, timeSpent: 0 };
                return {
                    progress: {
                        ...state.progress,
                        dailyStats: {
                            ...state.progress.dailyStats,
                            [today]: {
                                ...currentStats,
                                xp: currentStats.xp + amount,
                            }
                        }
                    }
                };
            }),

            markWordLearned: () => set((state) => {
                const today = getTodayISO();
                const currentStats = state.progress.dailyStats[today] || { date: today, xp: 0, timeSpent: 0, wordsLearned: 0 };
                return {
                    progress: {
                        ...state.progress,
                        totalLearned: state.progress.totalLearned + 1,
                        dailyStats: {
                            ...state.progress.dailyStats,
                            [today]: {
                                ...currentStats,
                                wordsLearned: (currentStats.wordsLearned || 0) + 1,
                            }
                        }
                    }
                };
            }),

            saveQuizResult: () => {
                // Just a placeholder for now to trigger updates
                get().addXP(10);
            },

            setDailyGoal: (goal) => set((state) => ({
                progress: {
                    ...state.progress,
                    dailyGoal: goal
                }
            }))
        }),
        {
            name: 'lingolearn-progress', // LocalStorage key
        }
    )
);
