import type { Question } from "@/lib/types";
import { mc, ordering, open } from "./helpers";
import { buildQuestion } from "../generators/helpers";

export const recAnswerFirst: Question[] = [
  mc("rec-answer-first", 2, "What is the recommended structure for a final case recommendation?", [
    "Answer first, then 2-3 supporting facts, then a key risk, then a next step",
    "A long chronological retelling of every calculation performed",
    "Only the risks, with no actual recommendation",
    "Ask the interviewer what they think the answer should be",
  ], 0, {
    explanation: "Leading with the answer (not building up to it) respects the client's time and mirrors how real executives want to receive advice.",
    whyItMatters: "This 'answer-first' structure is one of the most heavily graded elements of the case closing.",
  }),
  ordering("rec-answer-first", 2, "Put the elements of a strong final recommendation in the right order.", [
    "State the recommendation clearly and directly",
    "Give 2-3 supporting reasons/facts from the analysis",
    "Acknowledge a key risk or limitation",
    "Propose a concrete next step",
  ], [0, 1, 2, 3], {
    explanation: "Answer first, support second, risk third, next step last - this order maximizes clarity and demonstrates balanced judgment.",
  }),
];

export const recImproveWeak: Question[] = [
  open("rec-improve-weak", 3, "Improve this weak recommendation: \"I think the client should maybe think about possibly expanding, since the numbers looked kind of good, but there could be some risks I guess.\"", {
    sampleAnswer: "I recommend the client proceed with expansion into the new market. This is supported by three findings: (1) the market is large and growing at 12% annually, (2) our unit economics analysis shows a 14-month payback on entry costs, and (3) the client's existing distribution capabilities transfer directly to this market. The key risk is currency exposure, since the new market's currency has been volatile - I'd recommend hedging a portion of expected revenue. Next step: run a focused pilot in one region before committing to full-scale rollout.",
    keywords: ["recommend", "payback", "risk", "next step", "pilot"],
    explanation: "The improved version leads with a direct, confident recommendation, cites specific supporting facts, names one real risk with a mitigation, and proposes a concrete next step - eliminating all the hedging language.",
    whyItMatters: "Interviewers frequently show a weak recommendation and ask candidates to strengthen it - this tests communication as directly as any calculation does.",
    hints: ["Remove hedging language ('maybe', 'kind of', 'I guess') entirely.", "Add specific, quantified supporting facts.", "Name ONE real risk, not a vague gesture at risk.", "End with an actionable next step."],
    mistakeType: "communication",
  }),
  open("rec-improve-weak", 3, "Improve this weak recommendation: \"Costs are too high so you should probably cut some costs somewhere to fix the profit problem.\"", {
    sampleAnswer: "I recommend the client target a $15M reduction in fixed overhead within underperforming regional offices, which our analysis showed account for 40% of the profit decline despite only 22% of revenue. This is supported by: (1) those offices have 30% lower revenue per employee than the network average, (2) headcount grew 18% there over two years without matching revenue growth, and (3) closing the gap to network-average productivity would recover most of the lost margin. Key risk: consolidation could disrupt service in those regions - I'd recommend a phased approach over two quarters. Next step: validate this with a deeper review of the three lowest-performing offices.",
    keywords: ["specific", "region", "phased", "risk", "next step"],
    explanation: "The improved version replaces a vague 'cut costs somewhere' with a specific, quantified, defensible target grounded in the actual analysis.",
    whyItMatters: "Vague recommendations ('cut costs', 'improve marketing') without specificity are the most common reason strong analysis still earns a weak case rating.",
    hints: ["Vague recommendations like 'cut some costs' aren't actionable - get specific about WHERE and HOW MUCH.", "Ground the recommendation in the actual data/analysis from the case.", "Add a risk and a next step."],
    mistakeType: "communication",
  }),
];

export const recSelectBest: Question[] = [
  buildQuestion({
    skillId: "rec-select-best",
    difficulty: 3,
    type: "recommendation-selection",
    context: "Analysis showed Segment A is highly profitable and growing, while Segment B is unprofitable and shrinking.",
    prompt: "Which recommendation is STRONGEST?",
    choices: [
      "Reallocate marketing and product investment toward Segment A, while running a focused review of whether Segment B is fixable or should be phased out",
      "Invest equally in both segments to be fair",
      "Focus entirely on Segment B since it needs the most help",
      "Make no changes since the current strategy is working",
    ],
    correctChoiceIndexes: [0],
    explanationSteps: [{ label: "Why", detail: "The strongest recommendation directly follows from the data: double down on the high-value/growing segment while deciding B's fate deliberately, rather than treating both segments identically." }],
    hints: ["The recommendation should follow directly from which segment the data favors."],
    mistakeType: "business-judgment",
  }),
  buildQuestion({
    skillId: "rec-select-best",
    difficulty: 4,
    type: "error-identification",
    context: "A candidate's final recommendation: \"Based on my analysis, I recommend the client cut prices by 20% across all products, because lower prices always increase sales, and increasing sales is good for the company.\"",
    prompt: "What is the biggest flaw in this recommendation?",
    choices: [
      "It assumes lower prices always increase PROFIT, without checking the effect on contribution margin or elasticity - more sales at a lower margin can reduce total profit",
      "The recommendation is too short",
      "20% is too small a price cut to matter",
      "There is no flaw - this is a strong recommendation",
    ],
    correctChoiceIndexes: [0],
    explanationSteps: [{ label: "The core error", detail: "More sales volume doesn't guarantee more profit if margin per unit falls faster than volume rises - the recommendation never checks this tradeoff, and 'increasing sales is good' is not the same as 'increasing profit.'" }],
    whyItMatters: "Spotting flawed logic in a proposed recommendation is a common case-closing exercise - and a preview of the kind of scrutiny your OWN recommendations will get.",
    commonTrap: "Confusing a growth in sales/volume with a growth in profit.",
    hints: ["Does more sales volume always mean more profit?", "What's missing from this reasoning about price and margin?"],
    mistakeType: "business-judgment",
  }),
];
