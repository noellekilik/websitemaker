import type { SkillMastery } from "./types";
import { SKILLS } from "./curriculum/modules";
import { overallReadiness } from "./mastery";

export interface SkillWithScore {
  skillId: string;
  name: string;
  moduleTitle: string;
  score: number;
}

import { getModule } from "./curriculum";

export function practicedSkills(mastery: Record<string, SkillMastery>): SkillWithScore[] {
  return Object.values(mastery)
    .filter((m) => m.attempts > 0)
    .map((m) => {
      const skill = SKILLS.find((s) => s.id === m.skillId);
      return {
        skillId: m.skillId,
        name: skill?.name ?? m.skillId,
        moduleTitle: skill ? (getModule(skill.moduleId)?.title ?? "") : "",
        score: m.score,
      };
    });
}

export function weakestSkills(mastery: Record<string, SkillMastery>, n = 5): SkillWithScore[] {
  return practicedSkills(mastery)
    .sort((a, b) => a.score - b.score)
    .slice(0, n);
}

export function strongestSkills(mastery: Record<string, SkillMastery>, n = 5): SkillWithScore[] {
  return practicedSkills(mastery)
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
}

export function skillsMasteredCount(mastery: Record<string, SkillMastery>): number {
  return Object.values(mastery).filter((m) => m.score >= 90).length;
}

export function skillsInProgressCount(mastery: Record<string, SkillMastery>): number {
  return Object.values(mastery).filter((m) => m.score > 0 && m.score < 90).length;
}

export function readinessPercent(mastery: Record<string, SkillMastery>): number {
  return overallReadiness(Object.values(mastery));
}

export function recommendedNextSkillId(mastery: Record<string, SkillMastery>): string {
  const weak = weakestSkills(mastery, 1);
  if (weak.length > 0 && weak[0].score < 80) return weak[0].skillId;
  // Nothing weak yet (or brand new) - recommend the first not-yet-practiced skill.
  const practicedIds = new Set(Object.keys(mastery).filter((id) => mastery[id].attempts > 0));
  const next = SKILLS.find((s) => !practicedIds.has(s.id));
  return next?.id ?? SKILLS[0].id;
}
