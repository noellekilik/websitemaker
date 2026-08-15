import type { AttemptRecord, DifficultyLevel, SkillMastery } from "./types";

/** Picks the next question's difficulty for a skill based on mastery score
 * and recent streak, so practice gets harder as the learner improves and
 * eases off after a couple of misses. */
export function nextDifficulty(
  mastery: SkillMastery | undefined,
  recentAttempts: AttemptRecord[],
  beginnerMode: boolean
): DifficultyLevel {
  const score = mastery?.score ?? 0;

  let base: DifficultyLevel;
  if (score < 30) base = 1;
  else if (score < 60) base = 2;
  else if (score < 80) base = 3;
  else if (score < 90) base = 4;
  else base = 5;

  const last3 = recentAttempts.slice(-3);
  const streakCorrect = last3.length === 3 && last3.every((a) => a.correct);
  const streakWrong = last3.length >= 2 && last3.slice(-2).every((a) => !a.correct);

  let level = base;
  if (streakCorrect) level = Math.min(5, level + 1) as DifficultyLevel;
  if (streakWrong) level = Math.max(1, level - 1) as DifficultyLevel;

  if (beginnerMode) {
    level = Math.min(level, 3) as DifficultyLevel;
  }

  return level;
}

export function recentAttemptsForSkill(
  attempts: AttemptRecord[],
  skillId: string,
  n = 10
): AttemptRecord[] {
  return attempts.filter((a) => a.skillId === skillId).slice(-n);
}
