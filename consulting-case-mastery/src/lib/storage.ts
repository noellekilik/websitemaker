import type { UserProgress } from "./types";

const STORAGE_KEY = "ccm.progress.v1";

export function emptyProgress(): UserProgress {
  return {
    streakDays: 0,
    lastActiveDate: null,
    mastery: {},
    errorLog: [],
    attempts: [],
    dailyActivity: {},
    beginnerMode: true,
    studyPlan: null,
    flashcardReviews: {},
    diagnosticResult: null,
    diagnosticTaken: false,
    storyBank: [],
    totalMinutesStudied: 0,
  };
}

/** Merge a freshly-loaded object with defaults so new fields added later
 * don't crash on users with an older localStorage payload. */
function withDefaults(partial: Partial<UserProgress>): UserProgress {
  return { ...emptyProgress(), ...partial };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return withDefaults(JSON.parse(raw));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: UserProgress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage unavailable (private mode / quota) - fail silently
  }
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
