import { Skill } from "../types";
import { MODULES, MODULE_BY_ID } from "./modules";
import { M1_SKILLS } from "./m01-mentalmath";
import { M2_SKILLS } from "./m02-casemath";
import { M3_SKILLS } from "./m03-fundamentals";
import { M4_SKILLS } from "./m04-segmentation";
import { M5_SKILLS } from "./m05-revenue";
import { M6_SKILLS } from "./m06-profitability";
import { M7_SKILLS } from "./m07-marketsizing";
import { M8_SKILLS } from "./m08-growth";
import { M9_SKILLS } from "./m09-marketentry";
import { M10_SKILLS } from "./m10-pricing";
import { M11_SKILLS } from "./m11-marketing";
import { M12_SKILLS } from "./m12-operations";
import { M13_SKILLS } from "./m13-ma";
import { M14_SKILLS } from "./m14-exhibits";
import { M15_SKILLS } from "./m15-structuring";
import { M16_SKILLS } from "./m16-brainstorming";
import { M17_SKILLS } from "./m17-synthesis";
import { M18_SKILLS } from "./m18-recommendations";
import { M19_SKILLS } from "./m19-industries";
import { M20_SKILLS } from "./m20-behavioral";
import { BONUS_QUESTIONS } from "./bonusQuestions";

const BASE_SKILLS: Skill[] = [
  ...M1_SKILLS,
  ...M2_SKILLS,
  ...M3_SKILLS,
  ...M4_SKILLS,
  ...M5_SKILLS,
  ...M6_SKILLS,
  ...M7_SKILLS,
  ...M8_SKILLS,
  ...M9_SKILLS,
  ...M10_SKILLS,
  ...M11_SKILLS,
  ...M12_SKILLS,
  ...M13_SKILLS,
  ...M14_SKILLS,
  ...M15_SKILLS,
  ...M16_SKILLS,
  ...M17_SKILLS,
  ...M18_SKILLS,
  ...M19_SKILLS,
  ...M20_SKILLS,
];

// Merge in extra hand-authored questions (see bonusQuestions.ts) without
// touching each module file's core content.
export const ALL_SKILLS: Skill[] = BASE_SKILLS.map((skill) => {
  const extra = BONUS_QUESTIONS.filter((q) => q.skillId === skill.id);
  return extra.length > 0 ? { ...skill, questions: [...skill.questions, ...extra] } : skill;
});

export const SKILL_BY_ID = new Map(ALL_SKILLS.map((s) => [s.id, s]));

export function getSkill(id: string): Skill | undefined {
  return SKILL_BY_ID.get(id);
}

export function skillsForModule(moduleId: string): Skill[] {
  return ALL_SKILLS.filter((s) => s.moduleId === moduleId);
}

export function skillsForCategory(categoryId: string): Skill[] {
  return ALL_SKILLS.filter((s) => s.categoryId === categoryId);
}

export { MODULES, MODULE_BY_ID };

export const TOTAL_SKILL_COUNT = ALL_SKILLS.length;

export const TOTAL_STATIC_QUESTION_COUNT = ALL_SKILLS.reduce((sum, s) => sum + s.questions.length, 0);
