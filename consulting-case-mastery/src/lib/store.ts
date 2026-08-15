"use client";

import { create } from "zustand";
import type {
  AttemptRecord,
  DifficultyLevel,
  ErrorLogEntry,
  FlashcardReview,
  MistakeType,
  StudyPlan,
  UserProgress,
} from "./types";
import { emptyProgress, loadProgress, saveProgress, resetProgress, todayIso } from "./storage";
import { emptyMastery, updateMastery } from "./mastery";

interface RecordAttemptInput {
  skillId: string;
  questionId: string;
  questionPrompt: string;
  difficulty: DifficultyLevel;
  correct: boolean;
  hintsUsed: number;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  mistakeType: MistakeType;
  timeMs: number;
}

interface ProgressStore extends UserProgress {
  hydrated: boolean;
  hydrate: () => void;
  recordAttempt: (input: RecordAttemptInput) => void;
  toggleBeginnerMode: () => void;
  setStudyPlan: (plan: StudyPlan) => void;
  toggleStudyTask: (taskId: string) => void;
  reviewFlashcard: (cardId: string, box: FlashcardReview["box"]) => void;
  setDiagnosticResult: (result: UserProgress["diagnosticResult"]) => void;
  addStoryBankEntry: (prompt: string, story: string) => void;
  removeStoryBankEntry: (id: string) => void;
  addMinutesStudied: (minutes: number) => void;
  resetAll: () => void;
}

function bumpStreak(progress: UserProgress): Pick<UserProgress, "streakDays" | "lastActiveDate"> {
  const today = todayIso();
  if (progress.lastActiveDate === today) {
    return { streakDays: progress.streakDays, lastActiveDate: today };
  }
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const streakDays = progress.lastActiveDate === yesterday ? progress.streakDays + 1 : 1;
  return { streakDays, lastActiveDate: today };
}

export const useProgressStore = create<ProgressStore>((set, get) => ({
  ...emptyProgress(),
  hydrated: false,

  hydrate: () => {
    const loaded = loadProgress();
    set({ ...loaded, hydrated: true });
  },

  recordAttempt: (input) => {
    const state = get();
    const currentMastery = state.mastery[input.skillId] ?? emptyMastery(input.skillId);
    const date = new Date().toISOString();
    const updatedMastery = updateMastery({
      current: currentMastery,
      difficulty: input.difficulty,
      correct: input.correct,
      hintsUsed: input.hintsUsed,
      dateIso: date,
    });

    const attempt: AttemptRecord = {
      id: `a_${date}_${Math.random().toString(36).slice(2, 8)}`,
      date,
      skillId: input.skillId,
      questionId: input.questionId,
      difficulty: input.difficulty,
      correct: input.correct,
      hintsUsed: input.hintsUsed,
      timeMs: input.timeMs,
    };

    const day = todayIso();
    const dayActivity = state.dailyActivity[day] ?? {
      date: day,
      questionsAnswered: 0,
      correct: 0,
      minutesStudied: 0,
    };

    const newErrorLog: ErrorLogEntry[] = input.correct
      ? state.errorLog
      : [
          {
            id: `e_${date}_${Math.random().toString(36).slice(2, 8)}`,
            date,
            skillId: input.skillId,
            questionId: input.questionId,
            questionPrompt: input.questionPrompt,
            userAnswer: input.userAnswer,
            correctAnswer: input.correctAnswer,
            mistakeType: input.mistakeType,
            explanation: input.explanation,
            masteryScoreAtTime: updatedMastery.score,
          },
          ...state.errorLog,
        ].slice(0, 500);

    const { streakDays, lastActiveDate } = bumpStreak(state);

    set({
      mastery: { ...state.mastery, [input.skillId]: updatedMastery },
      attempts: [...state.attempts, attempt].slice(-2000),
      errorLog: newErrorLog,
      dailyActivity: {
        ...state.dailyActivity,
        [day]: {
          ...dayActivity,
          questionsAnswered: dayActivity.questionsAnswered + 1,
          correct: dayActivity.correct + (input.correct ? 1 : 0),
        },
      },
      streakDays,
      lastActiveDate,
    });
    saveProgress(get());
  },

  toggleBeginnerMode: () => {
    set({ beginnerMode: !get().beginnerMode });
    saveProgress(get());
  },

  setStudyPlan: (plan) => {
    set({ studyPlan: plan });
    saveProgress(get());
  },

  toggleStudyTask: (taskId) => {
    const plan = get().studyPlan;
    if (!plan) return;
    const tasks = plan.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
    set({ studyPlan: { ...plan, tasks } });
    saveProgress(get());
  },

  reviewFlashcard: (cardId, box) => {
    const state = get();
    const existing = state.flashcardReviews[cardId];
    const review: FlashcardReview = {
      cardId,
      box,
      lastReviewed: new Date().toISOString(),
      timesReviewed: (existing?.timesReviewed ?? 0) + 1,
    };
    set({ flashcardReviews: { ...state.flashcardReviews, [cardId]: review } });
    saveProgress(get());
  },

  setDiagnosticResult: (result) => {
    set({ diagnosticResult: result, diagnosticTaken: true });
    saveProgress(get());
  },

  addStoryBankEntry: (prompt, story) => {
    const state = get();
    const entry = { id: `s_${Date.now()}`, prompt, story };
    set({ storyBank: [...state.storyBank, entry] });
    saveProgress(get());
  },

  removeStoryBankEntry: (id) => {
    set({ storyBank: get().storyBank.filter((s) => s.id !== id) });
    saveProgress(get());
  },

  addMinutesStudied: (minutes) => {
    const state = get();
    const day = todayIso();
    const dayActivity = state.dailyActivity[day] ?? {
      date: day,
      questionsAnswered: 0,
      correct: 0,
      minutesStudied: 0,
    };
    set({
      totalMinutesStudied: state.totalMinutesStudied + minutes,
      dailyActivity: {
        ...state.dailyActivity,
        [day]: { ...dayActivity, minutesStudied: dayActivity.minutesStudied + minutes },
      },
    });
    saveProgress(get());
  },

  resetAll: () => {
    resetProgress();
    set({ ...emptyProgress(), hydrated: true });
  },
}));
