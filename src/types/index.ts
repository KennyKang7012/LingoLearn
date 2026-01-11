// Shared Types for LingoLearn

export interface VocabularyCard {
  id: string;
  word: string;
  meaning: string;
  sentence: string;
  phonetic?: string;
  category?: string;
  audioUrl?: string; // Optional, can fall back to Web Speech
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface DailyStat {
  date: string; // ISO 8601 YYYY-MM-DD
  xp: number;
  timeSpent: number; // Seconds
  wordsLearned: number;
}

export interface UserProgress {
  streak: number;
  totalLearned: number;
  dailyGoal: number; // New: editable goal
  lastLogin: string; // ISO Date
  dailyStats: Record<string, DailyStat>;
  badges: string[];
}

export interface QuizQuestion {
  id: string;
  type: 'choice' | 'fill-in' | 'listening';
  question: string;
  options?: string[]; // For choice/listening
  answer: string;
}

export interface QuizResult {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
}
