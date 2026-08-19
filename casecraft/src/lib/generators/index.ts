import { DifficultyLevel, Question, QuestionGenerator } from "../types";
import { percentageGenerators } from "./percentages";
import { businessMathGenerators } from "./businessMath";
import { unitEconomicsGenerators } from "./unitEconomics";
import { weightedAndSizingGenerators } from "./weightedAndSizing";

export const ALL_GENERATORS: QuestionGenerator[] = [
  ...percentageGenerators,
  ...businessMathGenerators,
  ...unitEconomicsGenerators,
  ...weightedAndSizingGenerators,
];

const GENERATOR_BY_ID = new Map(ALL_GENERATORS.map((g) => [g.id, g]));

export function getGenerator(id: string): QuestionGenerator | undefined {
  return GENERATOR_BY_ID.get(id);
}

/** Generate a question from a generator id at the closest level it supports. */
export function generateFrom(generatorId: string, level: DifficultyLevel): Question | null {
  const gen = getGenerator(generatorId);
  if (!gen) return null;
  const closestLevel = gen.levels.includes(level)
    ? level
    : gen.levels.reduce((best, l) => (Math.abs(l - level) < Math.abs(best - level) ? l : best), gen.levels[0]);
  return gen.generate(closestLevel);
}

export function generatorsForSkill(skillId: string): QuestionGenerator[] {
  return ALL_GENERATORS.filter((g) => g.skillId === skillId);
}
