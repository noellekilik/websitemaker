import { DifficultyLevel, SkillMastery } from "./types";

/**
 * Points a correct/incorrect answer moves the mastery score, by difficulty.
 * Harder questions are worth more on the way up and cost more on the way
 * down, so 100 can only be reached by repeatedly clearing Level 4-5 items —
 * grinding Level 1s alone caps out well below Mastered.
 */
const GAIN_BY_LEVEL: Record<DifficultyLevel, number> = {
  1: 3,
  2: 5,
  3: 8,
  4: 12,
  5: 16,
};

const LOSS_BY_LEVEL: Record<DifficultyLevel, number> = {
  1: 2,
  2: 3,
  3: 5,
  4: 6,
  5: 7,
};

// Soft cap: below this score, level 4/5 gains are dampened so students can't
// skip the curve by getting lucky on one hard question early on.
const HARD_QUESTION_SCORE_GATE = 55;

export interface MasteryUpdateResult {
  mastery: SkillMastery;
  delta: number;
  levelChanged: boolean;
}

export function newSkillMastery(skillId: string): SkillMastery {
  return {
    skillId,
    score: 0,
    attempts: 0,
    correct: 0,
    lastPracticed: null,
    currentLevel: 1,
    streak: 0,
  };
}

/**
 * Update a skill's mastery record after one attempt.
 * `hintsUsed` softens the reward (each hint cuts the gain by ~20%).
 */
export function applyAttempt(
  prev: SkillMastery,
  level: DifficultyLevel,
  correct: boolean,
  hintsUsed: number
): MasteryUpdateResult {
  let delta: number;

  if (correct) {
    let gain = GAIN_BY_LEVEL[level];
    if (level >= 4 && prev.score < HARD_QUESTION_SCORE_GATE) {
      gain = Math.round(gain * 0.6);
    }
    const hintPenalty = Math.min(hintsUsed, 3) * 0.2;
    gain = Math.max(1, Math.round(gain * (1 - hintPenalty)));
    delta = gain;
  } else {
    delta = -LOSS_BY_LEVEL[level];
  }

  const nextScore = Math.max(0, Math.min(100, prev.score + delta));
  const nextStreak = correct ? prev.streak + 1 : 0;

  const mastery: SkillMastery = {
    ...prev,
    score: nextScore,
    attempts: prev.attempts + 1,
    correct: prev.correct + (correct ? 1 : 0),
    lastPracticed: Date.now(),
    streak: nextStreak,
    currentLevel: nextAdaptiveLevel(prev.currentLevel, nextScore, correct, nextStreak),
  };

  return { mastery, delta, levelChanged: mastery.currentLevel !== prev.currentLevel };
}

/**
 * Adaptive difficulty: climb after a short correct streak, back off after
 * two wrong answers in a row, otherwise hold. Score also acts as a floor —
 * students don't get served Level 5 while their score is still Beginner.
 */
function nextAdaptiveLevel(
  currentLevel: DifficultyLevel,
  score: number,
  correct: boolean,
  streak: number
): DifficultyLevel {
  const scoreCeiling = levelCeilingForScore(score);
  let level = currentLevel;

  if (correct && streak > 0 && streak % 2 === 0) {
    level = Math.min(5, level + 1) as DifficultyLevel;
  } else if (!correct) {
    level = Math.max(1, level - 1) as DifficultyLevel;
  }

  return Math.min(level, scoreCeiling) as DifficultyLevel;
}

function levelCeilingForScore(score: number): DifficultyLevel {
  if (score >= 80) return 5;
  if (score >= 60) return 4;
  if (score >= 30) return 3;
  if (score >= 10) return 2;
  return 1;
}

export function accuracyPct(m: SkillMastery): number {
  if (m.attempts === 0) return 0;
  return Math.round((m.correct / m.attempts) * 100);
}

/** Overall "consulting readiness" — weighted average of all tracked skills,
 * with skills never attempted counted as 0. */
export function overallReadiness(masteryMap: Record<string, SkillMastery>, totalSkillCount: number): number {
  const scores = Object.values(masteryMap).map((m) => m.score);
  const attemptedSum = scores.reduce((a, b) => a + b, 0);
  if (totalSkillCount === 0) return 0;
  return Math.round(attemptedSum / totalSkillCount);
}
