import type {
  DifficultyLevel,
  ExplanationStep,
  MistakeType,
  Question,
  QuestionExhibit,
} from "@/lib/types";
import { buildQuestion } from "../generators/helpers";

interface McOpts {
  context?: string;
  exhibit?: QuestionExhibit;
  explanation: string | ExplanationStep[];
  whyItMatters?: string;
  commonTrap?: string;
  hints?: string[];
  mistakeType?: MistakeType;
}

function steps(explanation: string | ExplanationStep[]): ExplanationStep[] {
  return typeof explanation === "string" ? [{ label: "Explanation", detail: explanation }] : explanation;
}

/** Multiple choice with a single correct answer. */
export function mc(
  skillId: string,
  difficulty: DifficultyLevel,
  prompt: string,
  choices: string[],
  correctIndex: number,
  opts: McOpts
): Question {
  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    prompt,
    context: opts.context,
    exhibit: opts.exhibit,
    choices,
    correctChoiceIndexes: [correctIndex],
    explanationSteps: steps(opts.explanation),
    whyItMatters: opts.whyItMatters,
    commonTrap: opts.commonTrap,
    hints: opts.hints ?? ["Think about which choice most directly answers the question.", "Eliminate the choices you know are wrong first."],
    mistakeType: opts.mistakeType ?? "business-judgment",
  });
}

/** Select-all-that-apply. */
export function selectAll(
  skillId: string,
  difficulty: DifficultyLevel,
  prompt: string,
  choices: string[],
  correctIndexes: number[],
  opts: McOpts
): Question {
  return buildQuestion({
    skillId,
    difficulty,
    type: "select-all",
    prompt,
    context: opts.context,
    exhibit: opts.exhibit,
    choices,
    correctChoiceIndexes: correctIndexes,
    explanationSteps: steps(opts.explanation),
    whyItMatters: opts.whyItMatters,
    commonTrap: opts.commonTrap,
    hints: opts.hints ?? ["More than one choice may be correct.", "Re-read each option against the prompt individually."],
    mistakeType: opts.mistakeType ?? "business-judgment",
  });
}

/** Order a list of steps/items correctly. correctOrderIndexes gives the
 * order (as original indexes) that represents the correct sequence. */
export function ordering(
  skillId: string,
  difficulty: DifficultyLevel,
  prompt: string,
  items: string[],
  correctOrderIndexes: number[],
  opts: McOpts
): Question {
  return {
    ...buildQuestion({
      skillId,
      difficulty,
      type: "ordering",
      prompt,
      context: opts.context,
      explanationSteps: steps(opts.explanation),
      whyItMatters: opts.whyItMatters,
      commonTrap: opts.commonTrap,
      hints: opts.hints ?? ["Think about which step must logically come first."],
      mistakeType: opts.mistakeType ?? "structure",
    }),
    orderItems: items,
    correctOrder: correctOrderIndexes,
  };
}

export function matching(
  skillId: string,
  difficulty: DifficultyLevel,
  prompt: string,
  pairs: { left: string; right: string }[],
  opts: McOpts
): Question {
  return {
    ...buildQuestion({
      skillId,
      difficulty,
      type: "matching",
      prompt,
      context: opts.context,
      explanationSteps: steps(opts.explanation),
      whyItMatters: opts.whyItMatters,
      commonTrap: opts.commonTrap,
      hints: opts.hints ?? ["Match each term to its best-fitting definition."],
      mistakeType: opts.mistakeType ?? "business-judgment",
    }),
    matchingPairs: pairs,
  };
}

interface OpenOpts {
  context?: string;
  exhibit?: QuestionExhibit;
  sampleAnswer: string;
  keywords: string[];
  explanation: string | ExplanationStep[];
  whyItMatters?: string;
  commonTrap?: string;
  hints?: string[];
  mistakeType?: MistakeType;
  type?: "short-answer" | "structure-building" | "case-prompt";
}

/** Free-response question, self-assessed against a sample answer + keywords. */
export function open(skillId: string, difficulty: DifficultyLevel, prompt: string, opts: OpenOpts): Question {
  const q = buildQuestion({
    skillId,
    difficulty,
    type: opts.type ?? "short-answer",
    prompt,
    context: opts.context,
    exhibit: opts.exhibit,
    explanationSteps: steps(opts.explanation),
    whyItMatters: opts.whyItMatters,
    commonTrap: opts.commonTrap,
    hints: opts.hints ?? ["Structure your answer: claim first, then 2-3 supporting reasons."],
    mistakeType: opts.mistakeType ?? "communication",
  });
  q.sampleAnswer = opts.sampleAnswer;
  q.acceptableKeywords = opts.keywords;
  return q;
}
