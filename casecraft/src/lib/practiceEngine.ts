import { DifficultyLevel, Question, Skill, SkillMastery } from "./types";
import { generateFrom } from "./generators";
import { ALL_SKILLS } from "./curriculum";

function choice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Get the next practice question for a skill at a given difficulty level. */
export function nextQuestionForSkill(skill: Skill, level: DifficultyLevel, excludeIds: string[] = []): Question | null {
  if (skill.generatorIds.length > 0) {
    const genId = choice(skill.generatorIds);
    return generateFrom(genId, level);
  }

  if (skill.questions.length === 0) return null;

  const candidates = skill.questions.filter((q) => !excludeIds.includes(q.id));
  const pool = candidates.length > 0 ? candidates : skill.questions;

  const sorted = [...pool].sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level));
  const closestLevel = sorted[0].level;
  const top = sorted.filter((q) => q.level === closestLevel);
  return choice(top);
}

/** Skills sorted from weakest to strongest, only counting skills with at least one attempt (unless includeUnattempted). */
export function weakestSkills(
  mastery: Record<string, SkillMastery>,
  count: number,
  includeUnattempted = false
): { skill: Skill; score: number }[] {
  const withScores = ALL_SKILLS.map((skill) => ({
    skill,
    score: mastery[skill.id]?.score ?? 0,
    attempted: !!mastery[skill.id],
  })).filter((s) => includeUnattempted || s.attempted);

  return withScores.sort((a, b) => a.score - b.score).slice(0, count);
}

export function strongestSkills(mastery: Record<string, SkillMastery>, count: number): { skill: Skill; score: number }[] {
  const withScores = ALL_SKILLS.filter((s) => mastery[s.id]).map((skill) => ({ skill, score: mastery[skill.id].score }));
  return withScores.sort((a, b) => b.score - a.score).slice(0, count);
}

/** A single recommended "next lesson" — the lowest-scoring attempted skill, or the first never-attempted skill. */
export function recommendedSkill(mastery: Record<string, SkillMastery>): Skill {
  const attempted = ALL_SKILLS.filter((s) => mastery[s.id] && mastery[s.id].score < 90);
  if (attempted.length > 0) {
    return attempted.sort((a, b) => mastery[a.id].score - mastery[b.id].score)[0];
  }
  const unattempted = ALL_SKILLS.find((s) => !mastery[s.id]);
  return unattempted ?? ALL_SKILLS[0];
}

export function skillsWithAnyAttempt(mastery: Record<string, SkillMastery>): Skill[] {
  return ALL_SKILLS.filter((s) => mastery[s.id] && mastery[s.id].attempts > 0);
}
