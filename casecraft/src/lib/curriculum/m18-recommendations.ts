import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m18";

export const M18_SKILLS: Skill[] = [
  {
    id: "recommendation-structure",
    code: "S.1",
    name: "The Recommendation Structure: Answer, Support, Risk, Next Step",
    moduleId: M,
    categoryId: "m18-recs",
    summary: "The four-part structure every final case recommendation should follow.",
    lesson: {
      whatIsIt: "A strong final recommendation states: the Answer first (your actual recommendation, stated plainly), 2-3 Supporting Facts (the key evidence from the case), a Risk (a real limitation or downside worth flagging), and a Next Step (what should happen next to act on it or de-risk it).",
      whyItMatters: "This 'answer-first' structure is exactly how real consultants communicate to time-pressed executives — burying the recommendation at the end of a long narrative is a major red flag.",
      formula: "Answer → 2-3 Supporting Facts → Risk → Next Step",
      workedExample: {
        setup: "Give a well-structured recommendation for: should the client launch the new product line?",
        steps: [
          "Answer: Yes, the client should launch the new product line.",
          "Support: (1) Break-even is achievable within realistic demand estimates, (2) it addresses an underserved customer segment, (3) it leverages existing manufacturing capacity.",
          "Risk: Demand could be overestimated if competitor response is more aggressive than modeled.",
          "Next step: Run a limited regional pilot before full national rollout to validate demand assumptions.",
        ],
        answer: "A complete, four-part recommendation.",
      },
      commonTrap: "Starting with a long narrative build-up and only revealing the actual recommendation at the very end — always lead with the answer.",
      yourTurn: {
        prompt: "In the answer-first structure, what comes FIRST?",
        kind: "short-answer",
        answer: "the answer / recommendation",
        explanation: "Always state your recommendation before walking through supporting detail.",
      },
    },
    questions: [
      sq({
        skillId: "recommendation-structure",
        level: 3,
        kind: "error-identification",
        prompt: "A candidate's closing statement: 'Well, we looked at a lot of data, the margins were mixed, the market has some challenges, but overall I think... maybe they should think about possibly expanding, though it's complicated.' What's the core problem?",
        options: opts(
          "There's no clear, confident answer stated — it hedges instead of committing to a recommendation",
          "There's too much supporting evidence",
          "The risk section is too long",
          "Nothing is wrong with this closing"
        ),
        answer: "a",
        steps: ["A real recommendation must commit to a clear answer, then support it — hedging language ('maybe,' 'possibly,' 'it's complicated') undermines the entire structure."],
        mistakeType: "Communication",
      }),
      sq({
        skillId: "recommendation-structure",
        level: 4,
        kind: "recommendation",
        prompt: "Improve this weak recommendation: 'I think the company should probably think about maybe raising prices at some point, since costs went up a little.' Write a stronger, four-part version (1-3 sentences).",
        answer: [
          "clear yes/no answer",
          "2-3 supporting facts",
          "a risk",
          "a next step",
        ],
        steps: [
          "A strong rewrite states a clear answer ('Yes, raise prices by X%'), cites 2-3 concrete supporting facts from the case, flags a real risk (e.g., volume sensitivity), and proposes a concrete next step (e.g., pilot the increase in one region first).",
        ],
        mistakeType: "Communication",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "improving-weak-recommendations",
    code: "S.2",
    name: "Diagnosing & Improving Weak Recommendations",
    moduleId: M,
    categoryId: "m18-recs",
    summary: "Practicing on deliberately bad recommendations to build a sharp eye for what's missing.",
    lesson: {
      whatIsIt: "This skill is about pattern-matching common recommendation failures: no clear answer, unsupported claims, no risk acknowledged, or no next step — and fixing them.",
      whyItMatters: "Being able to spot these failures in OTHERS' answers (and your own) is the fastest way to improve your own final recommendations.",
      formula: "Common failures: Hedging (no clear answer) • Unsupported (no evidence cited) • Overconfident (no risk flagged) • Dead-end (no next step)",
      workedExample: {
        setup: "Diagnose the flaw: 'The company should definitely acquire the target — it's a great strategic fit.' (End of answer.)",
        steps: [
          "The answer is clear (acquire), which is good.",
          "But 'great strategic fit' is a vague, unsupported claim — no specific facts from the case are cited.",
          "There's no risk mentioned and no next step — it reads as overconfident and incomplete.",
        ],
        answer: "Missing: specific supporting evidence, a stated risk, and a next step.",
      },
      commonTrap: "Believing a confident-sounding answer is automatically a strong one — confidence without evidence, risk-awareness, or a next step is still an incomplete recommendation.",
      yourTurn: {
        prompt: "A recommendation states an answer and 3 supporting facts but never mentions any risk. Is this recommendation complete?",
        kind: "short-answer",
        answer: "no",
        explanation: "A complete recommendation includes a risk and a next step in addition to the answer and support.",
      },
    },
    questions: [
      sq({
        skillId: "improving-weak-recommendations",
        level: 4,
        kind: "multiple-choice",
        prompt: "Which of these recommendations is most complete?",
        options: opts(
          "\"Yes, launch the product — break-even is achievable within 18 months, it fills a gap versus competitors, and initial customer interviews were positive. The main risk is overestimating demand, so I'd recommend a regional pilot first to validate before full rollout.\"",
          "\"Yes, launch it, it seems like a good idea.\"",
          "\"It's complicated — there are pros and cons on both sides.\"",
          "\"Launch it because the CEO seems to want it.\""
        ),
        answer: "a",
        steps: ["This is the only option with a clear answer, specific supporting facts, an acknowledged risk, and a concrete next step — the full four-part structure."],
        mistakeType: "Communication",
      }),
    ],
    generatorIds: [],
  },
];
