import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m17";

export const M17_SKILLS: Skill[] = [
  {
    id: "so-what-method",
    code: "R.1",
    name: "The 'So What?' Method",
    moduleId: M,
    categoryId: "m17-synthesis",
    summary: "Turning a raw calculation or data point into a business implication — every analysis needs a 'so what' before you move on.",
    lesson: {
      whatIsIt: "After any calculation or data read, synthesis means stating: the Observation (what the data shows), the Implication (why it matters for the client), and an Updated Hypothesis or Next Analysis (what you'd investigate next as a result).",
      whyItMatters: "A candidate who calculates correctly but never says what it MEANS looks like a calculator, not a consultant — synthesis is what makes you sound like one.",
      formula: "Observation → Implication → Updated Hypothesis / Next Step",
      workedExample: {
        setup: "You calculate that Region A's margin is 25% vs. the company average of 15%. Synthesize this.",
        steps: [
          "Observation: Region A's margin (25%) is 10 points above the company average.",
          "Implication: Whatever Region A is doing differently is working — this could be a template for other regions.",
          "Next step: investigate what specifically differs about Region A's cost structure or pricing versus the rest of the company.",
        ],
        answer: "A full synthesis, not just a bare number.",
      },
      commonTrap: "Stopping at the observation ('Region A's margin is 25%') without ever stating why that matters or what to do next.",
      yourTurn: {
        prompt: "After calculating a number, what should you ALWAYS add before moving to the next question?",
        kind: "short-answer",
        answer: "so what / implication",
        explanation: "Always connect the number back to what it means for the client's decision.",
      },
    },
    questions: [
      sq({
        skillId: "so-what-method",
        level: 3,
        kind: "multiple-choice",
        prompt: "A candidate calculates 'break-even is 5,000 units, and realistic demand is 3,000 units' and then immediately asks for the next exhibit. What's missing?",
        options: opts(
          "A synthesis: stating that this shortfall means the current plan isn't viable as-is and flagging what should be investigated next",
          "Nothing is missing — the math was correct",
          "The candidate should have asked for a different exhibit instead",
          "The break-even calculation itself was wrong"
        ),
        answer: "a",
        steps: ["Correct math without a stated implication is incomplete — the candidate needs to say what the shortfall MEANS for the recommendation and what to check next."],
        mistakeType: "Communication",
      }),
      sq({
        skillId: "so-what-method",
        level: 4,
        kind: "short-answer",
        prompt: "You find that customer churn is highest in the first 30 days after signup. Write a one-sentence 'so what' synthesis.",
        answer: ["onboarding", "early experience is likely the problem", "investigate onboarding process"],
        steps: ["A strong synthesis connects the data point to a likely root cause and next step: 'This suggests the early onboarding experience isn't successfully engaging new customers, so we should investigate the onboarding flow specifically.'"],
        mistakeType: "Communication",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "hypothesis-updating",
    code: "R.2",
    name: "Updating Your Hypothesis as New Data Arrives",
    moduleId: M,
    categoryId: "m17-synthesis",
    summary: "Treating each new exhibit as a chance to confirm, refine, or completely discard your working hypothesis.",
    lesson: {
      whatIsIt: "As new data comes in during a case, you should explicitly revisit your working hypothesis: does this confirm it, partially refine it, or disprove it entirely (requiring a new one)?",
      whyItMatters: "Interviewers are watching whether you're rigid (clinging to a disproven hypothesis) or too scattered (abandoning a good hypothesis at the first contradictory data point).",
      formula: "New data → Confirms, Refines, or Disproves the hypothesis → state which, explicitly",
      workedExample: {
        setup: "Your hypothesis was 'the profit decline is due to rising costs.' New data shows costs have been flat, but average price has fallen 12%. What do you do?",
        steps: [
          "State explicitly: 'This data disproves my cost hypothesis — costs are flat.'",
          "Update: 'The new working hypothesis is that a price decline is the primary driver — let's investigate why price fell.'",
        ],
        answer: "An explicit pivot, not silent abandonment or stubborn persistence.",
      },
      commonTrap: "Continuing to reference an already-disproven hypothesis instead of explicitly updating it in front of the interviewer.",
      yourTurn: {
        prompt: "If new data clearly contradicts your hypothesis, should you keep pursuing it anyway to avoid looking wrong?",
        kind: "short-answer",
        answer: "no",
        explanation: "Update or discard a disproven hypothesis openly — that's a sign of strong analytical thinking, not weakness.",
      },
    },
    questions: [
      sq({
        skillId: "hypothesis-updating",
        level: 3,
        kind: "multiple-choice",
        prompt: "Your hypothesis was 'declining volume is driven by increased competition.' New data shows no new competitors entered the market. What should you do?",
        options: opts(
          "Explicitly state the hypothesis is not supported and pivot to investigating other explanations (e.g., internal factors like product or service issues)",
          "Ignore the new data and keep investigating competition anyway",
          "End the case immediately",
          "Assume the data must be wrong"
        ),
        answer: "a",
        steps: ["When data doesn't support a hypothesis, explicitly acknowledge it and pivot your investigation — this is exactly the flexible, evidence-driven thinking interviewers want to see."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
];
