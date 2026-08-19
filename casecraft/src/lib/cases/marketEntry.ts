import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const MARLOW_ENTRY_CASE: MiniCase = {
  id: "case-marlow-entry",
  title: "Marlow Hotels: Should We Enter Vietnam?",
  clientName: "Marlow Hotels",
  caseType: "market-entry",
  industry: "Hospitality",
  difficulty: 4,
  briefing:
    "Marlow Hotels, a mid-scale US hotel chain, is considering entering Vietnam, where it currently has no presence. The CEO wants a recommendation on whether to enter.",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "What framework would you use to structure this decision?",
      question: {
        kind: "multiple-choice",
        prompt: "Which structure fits best?",
        options: opts(
          "The four market entry questions: is it attractive, can we win, will the economics work, can we execute",
          "A pure market sizing calculation only",
          "A pure pricing analysis only",
          "Just ask the CEO what they think"
        ),
        answer: "a",
        explanation: "This is a textbook market entry case — the four-question framework is the natural structure.",
      },
    },
    {
      id: "s2",
      interviewerPrompt:
        "On attractiveness: Vietnam's hotel market is growing 12%/year, versus 3%/year in Marlow's home market. However, three well-capitalized international chains have entered in the last 3 years.",
      question: {
        kind: "multiple-choice",
        prompt: "What does this suggest about market attractiveness?",
        options: opts(
          "High growth makes it attractive, but rising competitive intensity means the 'can we win' question deserves extra scrutiny",
          "The market is definitely unattractive due to competition",
          "The market is definitely attractive with no caveats",
          "Growth rate is irrelevant to attractiveness"
        ),
        answer: "a",
        explanation:
          "Fast growth is a genuine positive, but increasing competitive intensity is a real signal that simply being first-to-market is no longer an option — the 'right to win' question becomes more important.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "On 'can we win': Marlow's brand is known for reliable mid-scale business travel amenities. Vietnam's fastest-growing hotel segment is actually budget leisure travel for domestic tourists, not business travel.",
      question: {
        kind: "short-answer",
        prompt: "What's the implication for Marlow's right to win?",
        answer: [
          "Marlow's positioning may not match the fastest-growing segment",
          "mismatch between Marlow's business-travel strength and the budget leisure segment growth",
        ],
        explanation:
          "There's a mismatch: Marlow's core strength (mid-scale business travel) doesn't align with the segment actually driving growth (budget domestic leisure) — this weakens their natural 'right to win' in the fastest-growing part of the market.",
      },
    },
    {
      id: "s4",
      interviewerPrompt:
        "On economics: entry would require $80M in upfront investment (building/partnering for 10 hotels), with expected annual profit of $8M once ramped up in year 3.",
      question: {
        kind: "numeric",
        prompt: "What is the simple payback period, in years (using year-3 steady-state profit)?",
        answer: 10,
        explanation: "Payback = $80M / $8M = 10 years — a notably long payback period for a market entry decision.",
      },
    },
  ],
  finalPrompt: "Give your final market entry recommendation using Answer → Support → Risk → Next Step.",
  finalGuidance:
    "Strong answer: (Answer) Don't enter at this scale/segment yet — or only enter after repositioning toward the budget leisure segment. (Support) Attractive overall growth (12%) is offset by rising competition, a segment mismatch with Marlow's core strength, and a long 10-year payback. (Risk) Sitting out entirely risks ceding the market to competitors permanently. (Next step) Consider a smaller pilot (2-3 hotels) targeting a hybrid business/leisure positioning to test demand and refine the economics before committing the full $80M.",
};
