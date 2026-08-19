"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Attempt,
  BehavioralStory,
  DiagnosticResult,
  ErrorLogEntry,
  FlashcardState,
  MistakeType,
  Question,
  SkillMastery,
  StudyPlan,
  UserProgress,
} from "./types";
import { applyAttempt, newSkillMastery } from "./mastery";

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const initialProgress: UserProgress = {
  createdAt: Date.now(),
  beginnerMode: true,
  streakDays: 0,
  lastActiveDate: null,
  totalQuestionsAnswered: 0,
  totalCorrect: 0,
  questionsToday: 0,
  correctToday: 0,
  todayDate: null,
  studyTimeMinutes: 0,
  mastery: {},
  attempts: [],
  errorLog: [],
  flashcards: {},
  diagnosticResult: null,
  studyPlan: null,
  behavioralStories: [],
  completedCaseIds: [],
};

interface RecordAttemptArgs {
  question: Question;
  skillName: string;
  userAnswer: string;
  correct: boolean;
  hintsUsed: number;
  mode: Attempt["mode"];
}

interface Store {
  progress: UserProgress;
  _hydrated: boolean;
  setHydrated: () => void;
  ensureToday: () => void;
  toggleBeginnerMode: () => void;
  getMastery: (skillId: string) => SkillMastery;
  recordAttempt: (args: RecordAttemptArgs) => { delta: number; mastery: SkillMastery };
  reviewFlashcard: (cardId: string, grade: "again" | "hard" | "good" | "easy") => void;
  setDiagnosticResult: (r: DiagnosticResult) => void;
  setStudyPlan: (p: StudyPlan) => void;
  toggleStudyTask: (taskId: string) => void;
  addStudyMinutes: (mins: number) => void;
  saveBehavioralStory: (s: BehavioralStory) => void;
  deleteBehavioralStory: (id: string) => void;
  markCaseComplete: (caseId: string) => void;
  resolveErrorLogEntry: (id: string) => void;
  clearAllProgress: () => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      progress: initialProgress,
      _hydrated: false,
      setHydrated: () => set({ _hydrated: true }),

      ensureToday: () => {
        const p = get().progress;
        const t = todayStr();
        if (p.todayDate === t) return;

        // Roll the daily streak forward if the user was active yesterday.
        let streakDays = p.streakDays;
        if (p.lastActiveDate) {
          const prevDate = new Date(p.lastActiveDate);
          const diffDays = Math.round((new Date(t).getTime() - prevDate.getTime()) / 86400000);
          if (diffDays > 1) streakDays = 0;
        }
        set({
          progress: {
            ...p,
            todayDate: t,
            questionsToday: 0,
            correctToday: 0,
            streakDays,
          },
        });
      },

      toggleBeginnerMode: () =>
        set((s) => ({ progress: { ...s.progress, beginnerMode: !s.progress.beginnerMode } })),

      getMastery: (skillId: string) => {
        return get().progress.mastery[skillId] ?? newSkillMastery(skillId);
      },

      recordAttempt: ({ question, skillName, userAnswer, correct, hintsUsed, mode }) => {
        get().ensureToday();
        const p = get().progress;
        const prevMastery = p.mastery[question.skillId] ?? newSkillMastery(question.skillId);
        const { mastery } = applyAttempt(prevMastery, question.level, correct, hintsUsed);

        const attempt: Attempt = {
          id: uid(),
          skillId: question.skillId,
          questionId: question.id,
          timestamp: Date.now(),
          level: question.level,
          correct,
          usedHints: hintsUsed,
          userAnswer,
          correctAnswer: String(
            Array.isArray(question.answer)
              ? question.answer.join(", ")
              : typeof question.answer === "object"
              ? JSON.stringify(question.answer)
              : question.answer
          ),
          mode,
        };

        const newAttempts = [...p.attempts.slice(-999), attempt];

        let errorLog = p.errorLog;
        if (!correct) {
          const entry: ErrorLogEntry = {
            id: uid(),
            timestamp: Date.now(),
            skillId: question.skillId,
            skillName,
            questionId: question.id,
            questionPrompt: question.prompt,
            userAnswer,
            correctAnswer: attempt.correctAnswer,
            mistakeType: (question.mistakeType ?? "Business Judgment") as MistakeType,
            explanation: question.explanationSteps.join(" "),
            masteryScoreAtTime: mastery.score,
            resolved: false,
          };
          errorLog = [...p.errorLog, entry];
        }

        const lastActiveDate = todayStr();
        const streakBump = p.lastActiveDate === lastActiveDate ? p.streakDays : p.streakDays + 1;

        set({
          progress: {
            ...p,
            mastery: { ...p.mastery, [question.skillId]: mastery },
            attempts: newAttempts,
            errorLog,
            totalQuestionsAnswered: p.totalQuestionsAnswered + 1,
            totalCorrect: p.totalCorrect + (correct ? 1 : 0),
            questionsToday: p.questionsToday + 1,
            correctToday: p.correctToday + (correct ? 1 : 0),
            lastActiveDate,
            streakDays: streakBump,
          },
        });

        return { delta: mastery.score - prevMastery.score, mastery };
      },

      reviewFlashcard: (cardId, grade) => {
        const p = get().progress;
        const prev: FlashcardState =
          p.flashcards[cardId] ?? { cardId, box: 0, lastReviewed: null, nextDue: Date.now(), reviews: 0 };

        let box = prev.box;
        if (grade === "again") box = 0;
        else if (grade === "hard") box = Math.max(0, box - 1) as FlashcardState["box"];
        else if (grade === "good") box = Math.min(4, box + 1) as FlashcardState["box"];
        else box = 4;

        const intervalDays = [0, 1, 3, 7, 21][box];
        const next: FlashcardState = {
          cardId,
          box,
          lastReviewed: Date.now(),
          nextDue: Date.now() + intervalDays * 86400000,
          reviews: prev.reviews + 1,
        };

        set({ progress: { ...p, flashcards: { ...p.flashcards, [cardId]: next } } });
      },

      setDiagnosticResult: (r) => set((s) => ({ progress: { ...s.progress, diagnosticResult: r } })),

      setStudyPlan: (plan) => set((s) => ({ progress: { ...s.progress, studyPlan: plan } })),

      toggleStudyTask: (taskId) => {
        const p = get().progress;
        if (!p.studyPlan) return;
        const tasks = p.studyPlan.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
        set({ progress: { ...p, studyPlan: { ...p.studyPlan, tasks } } });
      },

      addStudyMinutes: (mins) =>
        set((s) => ({ progress: { ...s.progress, studyTimeMinutes: s.progress.studyTimeMinutes + mins } })),

      saveBehavioralStory: (story) => {
        const p = get().progress;
        const exists = p.behavioralStories.some((s) => s.id === story.id);
        const behavioralStories = exists
          ? p.behavioralStories.map((s) => (s.id === story.id ? story : s))
          : [...p.behavioralStories, story];
        set({ progress: { ...p, behavioralStories } });
      },

      deleteBehavioralStory: (id) =>
        set((s) => ({
          progress: { ...s.progress, behavioralStories: s.progress.behavioralStories.filter((b) => b.id !== id) },
        })),

      markCaseComplete: (caseId) =>
        set((s) => ({
          progress: {
            ...s.progress,
            completedCaseIds: s.progress.completedCaseIds.includes(caseId)
              ? s.progress.completedCaseIds
              : [...s.progress.completedCaseIds, caseId],
          },
        })),

      resolveErrorLogEntry: (id) =>
        set((s) => ({
          progress: {
            ...s.progress,
            errorLog: s.progress.errorLog.map((e) => (e.id === id ? { ...e, resolved: true } : e)),
          },
        })),

      clearAllProgress: () => set({ progress: initialProgress }),
    }),
    {
      name: "casecraft-progress-v1",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);

export function newId(): string {
  return uid();
}
