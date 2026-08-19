import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m13";

export const M13_SKILLS: Skill[] = [
  {
    id: "synergies-and-valuation",
    code: "N.1",
    name: "Synergies & Deal Valuation Logic",
    moduleId: M,
    categoryId: "m13-ma",
    summary: "How a target's standalone value combines with cost and revenue synergies (minus integration costs and risk) to determine deal value.",
    lesson: {
      whatIsIt: "Standalone value is what the target is worth on its own. Cost synergies are savings from combining operations (e.g., eliminating duplicate functions). Revenue synergies are new revenue possible only because of the combination (e.g., cross-selling). Integration costs are the one-time costs to actually merge the businesses.",
      whyItMatters: "Overpaying for a deal (ignoring integration costs and risk, or overestimating synergies) is one of the most common causes of M&A failure — this is exactly what interviewers probe.",
      formula: "Deal Value = Standalone Value + Synergies − Integration Costs − Risk Discount",
      workedExample: {
        setup: "A target's standalone value is $200M. Expected cost synergies are $30M (NPV), revenue synergies $10M (NPV), integration costs $15M, and a risk discount of $10M is applied. What is the deal value?",
        steps: ["Deal Value = $200M + $30M + $10M − $15M − $10M"],
        answer: "$215M",
      },
      commonTrap: "Adding synergies at their full 'best case' value without discounting for execution risk or netting out integration costs.",
      yourTurn: {
        prompt: "Standalone value is $100M, synergies are $20M, integration costs are $5M. What's a simple deal value estimate (ignoring risk discount)?",
        kind: "dollar",
        answer: 115000000,
        explanation: "$100M + $20M - $5M = $115M.",
      },
    },
    questions: [
      sq({
        skillId: "synergies-and-valuation",
        level: 3,
        kind: "multiple-choice",
        prompt: "Which of these is a REVENUE synergy (not a cost synergy)?",
        options: opts(
          "Cross-selling the acquirer's products to the target's existing customer base",
          "Closing a duplicate headquarters office",
          "Consolidating two IT systems into one",
          "Eliminating a redundant finance team"
        ),
        answer: "a",
        steps: ["Revenue synergies come from NEW revenue enabled by the combination (like cross-selling); the other three examples are all cost reductions from eliminating duplication."],
        mistakeType: "Formula Selection",
      }),
      sq({
        skillId: "synergies-and-valuation",
        level: 4,
        kind: "dollar",
        prompt: "Standalone value $150M, cost synergies $25M, revenue synergies $15M, integration costs $20M, risk discount $10M. What is total deal value?",
        answer: 160000000,
        steps: ["$150M + $25M + $15M − $20M − $10M = $160M."],
        mistakeType: "Arithmetic",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "integration-risk",
    code: "N.2",
    name: "Integration Risk & Cultural Fit",
    moduleId: M,
    categoryId: "m13-ma",
    summary: "Why the hardest part of M&A is often what happens AFTER the deal closes, not the deal terms themselves.",
    lesson: {
      whatIsIt: "Integration risk covers everything that can go wrong combining two organizations post-close: culture clashes, customer attrition, key talent departures, and system/process incompatibilities.",
      whyItMatters: "Many deals that look great on paper destroy value in practice because integration is underestimated — this is a favorite 'so what's the risk' probe in M&A cases.",
      formula: "Key integration risks: Culture mismatch • Customer loss during transition • Key employee attrition • System/process incompatibility • Regulatory/antitrust delay",
      workedExample: {
        setup: "A large, process-heavy acquirer buys a small, fast-moving startup. What integration risk is most likely?",
        steps: [
          "Cultural mismatch: the startup's fast, informal culture may clash badly with the acquirer's bureaucratic processes.",
          "Key talent (often the reason the startup was valuable) may leave if the culture feels stifling post-acquisition.",
        ],
        answer: "Cultural mismatch and key talent attrition are the primary risks in this classic big-acquirer/small-startup scenario.",
      },
      commonTrap: "Focusing only on financial/strategic fit and ignoring softer integration risks like culture and talent retention, which are common causes of real-world deal failure.",
      yourTurn: {
        prompt: "Losing key employees shortly after an acquisition closes is an example of what kind of risk?",
        kind: "short-answer",
        answer: "integration risk / talent retention risk",
        explanation: "This is a classic post-close integration risk.",
      },
    },
    questions: [
      sq({
        skillId: "integration-risk",
        level: 3,
        kind: "select-all",
        prompt: "Which of these are integration risks that should be assessed BEFORE closing an acquisition? Select all that apply.",
        options: opts("Cultural compatibility between the two organizations", "Retention risk for key target employees", "Customer overlap and potential attrition during transition", "The target's historical stock ticker symbol"),
        answer: ["a", "b", "c"],
        steps: ["Culture, talent retention, and customer attrition are all real integration risks worth diagnosing pre-close.", "A historical stock ticker symbol is irrelevant to integration risk."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "deal-structure-basics",
    code: "N.3",
    name: "Deal Structure Basics: Purchase Price & Payback",
    moduleId: M,
    categoryId: "m13-ma",
    summary: "How a deal's price relates to the acquirer's expected payback and required return.",
    lesson: {
      whatIsIt: "The purchase price is what the acquirer pays for the target. Like any investment, acquirers often assess how long it takes for the acquired business's profit to 'pay back' the purchase price.",
      whyItMatters: "This connects M&A directly back to the payback period concept from unit economics — a familiar tool applied at a bigger scale.",
      formula: "Simple Payback = Purchase Price / Annual Profit from Acquired Business (adjusted for synergies)",
      workedExample: {
        setup: "A company is acquired for $400M. Post-synergy annual profit is expected to be $50M. What is the simple payback period?",
        steps: ["Payback = $400M / $50M"],
        answer: "8 years",
      },
      commonTrap: "Using pre-synergy profit in the payback calculation, understating the deal's true attractiveness (or the reverse, if synergies are overestimated).",
      yourTurn: {
        prompt: "Purchase price is $100M, expected annual profit is $20M. What is the simple payback period?",
        kind: "numeric",
        answer: 5,
        explanation: "$100M / $20M = 5 years.",
      },
    },
    questions: [
      sq({
        skillId: "deal-structure-basics",
        level: 3,
        kind: "numeric",
        prompt: "A target is acquired for $250M. With synergies, post-deal annual profit is expected to be $31.25M. What is the payback period, in years?",
        answer: 8,
        steps: ["$250M / $31.25M = 8 years."],
        mistakeType: "Arithmetic",
      }),
    ],
    generatorIds: [],
  },
];
