import type { DifficultyLevel, Module, Question, Skill } from "@/lib/types";
import { MODULES, SKILLS, getModule, getSkill as getSkillRaw, getSkillsForModule } from "./modules";
import { getLessonForSkill } from "./lessons";
import { getGenerator } from "./generators/index";
import { getStaticQuestionsForSkill } from "./static/index";

export { MODULES, SKILLS, getModule, getSkillsForModule };

/** Returns a skill with its lesson content attached, if one exists. */
export function getSkill(skillId: string): Skill | undefined {
  const skill = getSkillRaw(skillId);
  if (!skill) return undefined;
  const lesson = getLessonForSkill(skillId);
  return lesson ? { ...skill, lesson } : skill;
}

export function getAllModulesWithSkills(): { module: Module; skills: Skill[] }[] {
  return MODULES.sort((a, b) => a.order - b.order).map((module) => ({
    module,
    skills: getSkillsForModule(module.id),
  }));
}

/** Get a single fresh question for a skill at a given difficulty.
 * Prefers the parameterized generator (unlimited variety); falls back to
 * the static bank, picking the closest available difficulty if an exact
 * match doesn't exist. */
export function getQuestionForSkill(
  skillId: string,
  difficulty: DifficultyLevel,
  opts?: { beginnerMode?: boolean }
): Question | undefined {
  const generator = getGenerator(skillId);
  if (generator) {
    return generator(difficulty, opts);
  }

  const bank = getStaticQuestionsForSkill(skillId);
  if (bank.length === 0) return undefined;

  const exact = bank.filter((q) => q.difficulty === difficulty);
  if (exact.length > 0) return exact[Math.floor(Math.random() * exact.length)];

  // Fall back to the closest difficulty available in the static bank.
  const sorted = [...bank].sort((a, b) => Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty));
  return sorted[0];
}

/** All static questions for a skill (used by lesson "your turn" previews,
 * flashcard-style review, etc). Generator-backed skills return an empty
 * array here since their supply is unlimited/dynamic. */
export function getStaticBank(skillId: string): Question[] {
  return getStaticQuestionsForSkill(skillId);
}

export function isGeneratorSkill(skillId: string): boolean {
  return !!getGenerator(skillId);
}

export function getAllSkillIds(): string[] {
  return SKILLS.map((s) => s.id);
}
