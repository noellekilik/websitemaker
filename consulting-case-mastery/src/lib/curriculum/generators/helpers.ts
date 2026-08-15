import type {
  DifficultyLevel,
  ExplanationStep,
  MistakeType,
  Question,
  QuestionExhibit,
  QuestionType,
} from "@/lib/types";

let counter = 0;
export function genId(skillId: string): string {
  counter += 1;
  return `${skillId}_g${Date.now().toString(36)}${counter}`;
}

export interface BuildQuestionInput {
  skillId: string;
  difficulty: DifficultyLevel;
  type?: QuestionType;
  prompt: string;
  context?: string;
  exhibit?: QuestionExhibit;
  correctValue?: number;
  tolerance?: number;
  unit?: string;
  choices?: string[];
  correctChoiceIndexes?: number[];
  explanationSteps: ExplanationStep[];
  whyItMatters?: string;
  commonTrap?: string;
  mentalShortcut?: string;
  hints: string[];
  mistakeType: MistakeType;
  sampleAnswer?: string;
  acceptableKeywords?: string[];
}

export function buildQuestion(input: BuildQuestionInput): Question {
  return {
    id: genId(input.skillId),
    skillId: input.skillId,
    difficulty: input.difficulty,
    type: input.type ?? "numeric",
    prompt: input.prompt,
    context: input.context,
    exhibit: input.exhibit,
    correctValue: input.correctValue,
    tolerance: input.tolerance,
    unit: input.unit,
    choices: input.choices,
    correctChoiceIndexes: input.correctChoiceIndexes,
    explanationSteps: input.explanationSteps,
    whyItMatters: input.whyItMatters,
    commonTrap: input.commonTrap,
    mentalShortcut: input.mentalShortcut,
    hints: input.hints,
    mistakeType: input.mistakeType,
    sampleAnswer: input.sampleAnswer,
    acceptableKeywords: input.acceptableKeywords,
  };
}

/** Shrinks numbers for beginner mode so mental math stays approachable. */
export function scaleForBeginner(n: number, beginnerMode?: boolean, factor = 0.5): number {
  return beginnerMode ? Math.max(1, Math.round(n * factor)) : n;
}
