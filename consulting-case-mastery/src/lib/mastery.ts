import type { DifficultyLevel, MasteryTier, SkillMastery } from "./types";

/** Points available for a correct answer at each difficulty level.
 * Harder questions are worth substantially more, so grinding easy
 * questions cannot carry a skill to Mastered. */
export const DIFFICULTY_WEIGHT: Record<DifficultyLevel, number> = {
  1: 4,
  2: 6,
  3: 9,
  4: 13,
  5: 18,
};

export function tierForScore(score: number): MasteryTier {
  if (score >= 100) return "mastered";
  if (score >= 90) return "near-mastery";
  if (score >= 80) return "strong";
  if (score >= 60) return "proficient";
  if (score >= 30) return "developing";
  return "beginner";
}

export const TIER_LABEL: Record<MasteryTier, string> = {
  beginner: "Beginner",
  developing: "Developing",
  proficient: "Proficient",
  strong: "Strong",
  "near-mastery": "Near Mastery",
  mastered: "Mastered",
};

export const TIER_COLOR: Record<MasteryTier, string> = {
  beginner: "bg-slate-300",
  developing: "bg-amber-400",
  proficient: "bg-sky-400",
  strong: "bg-blue-500",
  "near-mastery": "bg-emerald-400",
  mastered: "bg-emerald-600",
};

export function emptyMastery(skillId: string): SkillMastery {
  return {
    skillId,
    score: 0,
    attempts: 0,
    correct: 0,
    lastPracticed: null,
    highestDifficultyCorrect: 0,
  };
}

/** A hard cap: a skill cannot cross into "mastered" territory purely by
 * volume on easy questions - it needs demonstrated success at difficulty 4-5. */
function cappedScore(raw: number, highestDifficultyCorrect: DifficultyLevel | 0): number {
  let cap = 100;
  if (highestDifficultyCorrect < 3) cap = 65;
  else if (highestDifficultyCorrect < 4) cap = 85;
  else if (highestDifficultyCorrect < 5) cap = 96;
  return Math.min(raw, cap);
}

export interface MasteryUpdateInput {
  current: SkillMastery;
  difficulty: DifficultyLevel;
  correct: boolean;
  hintsUsed: number;
  dateIso: string;
}

export function updateMastery({
  current,
  difficulty,
  correct,
  hintsUsed,
  dateIso,
}: MasteryUpdateInput): SkillMastery {
  const weight = DIFFICULTY_WEIGHT[difficulty];
  let score = current.score;
  let highestDifficultyCorrect = current.highestDifficultyCorrect;

  if (correct) {
    // Hints reduce the points earned - up to 60% off for burning all hints.
    const hintPenalty = Math.min(0.6, hintsUsed * 0.2);
    // Diminishing returns as the skill approaches mastery, so late gains
    // require real accuracy rather than volume.
    const diminishing = Math.max(0.25, 1 - score / 130);
    const gain = weight * (1 - hintPenalty) * diminishing;
    score = score + gain;
    if (difficulty > highestDifficultyCorrect) {
      highestDifficultyCorrect = difficulty;
    }
  } else {
    // Missing an easy question costs less in absolute terms than missing a
    // hard one, but always costs something so guessing isn't free.
    const loss = Math.max(3, weight * 0.45);
    score = score - loss;
  }

  score = Math.max(0, Math.min(100, score));
  score = cappedScore(score, highestDifficultyCorrect);

  return {
    skillId: current.skillId,
    score: Math.round(score * 10) / 10,
    attempts: current.attempts + 1,
    correct: current.correct + (correct ? 1 : 0),
    lastPracticed: dateIso,
    highestDifficultyCorrect,
  };
}

export function overallReadiness(masteryRecords: SkillMastery[]): number {
  if (masteryRecords.length === 0) return 0;
  const sum = masteryRecords.reduce((acc, m) => acc + m.score, 0);
  return Math.round(sum / masteryRecords.length);
}
