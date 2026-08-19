import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const COBALT_MA_CASE: MiniCase = {
  id: "case-cobalt-ma",
  title: "Cobalt Bank's Acquisition Target",
  clientName: "Cobalt Bank",
  caseType: "ma",
  industry: "Banking & Financial Services",
  difficulty: 5,
  briefing:
    "Cobalt Bank, a regional bank, is evaluating an acquisition of a smaller digital-first competitor, NeoPay, to accelerate its digital banking capabilities. The board wants a recommendation on whether to proceed and at what price.",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "What are the major components you'd want to assess before recommending a purchase price?",
      question: {
        kind: "multiple-choice",
        prompt: "What's the right lens?",
        options: opts(
          "NeoPay's standalone value, plus expected synergies, minus integration costs and a risk discount",
          "Only NeoPay's current stock price",
          "Only Cobalt Bank's own market capitalization",
          "Whichever number the NeoPay CEO asks for"
        ),
        answer: "a",
        explanation: "Deal value = Standalone Value + Synergies − Integration Costs − Risk Discount is the standard M&A valuation lens.",
      },
    },
    {
      id: "s2",
      interviewerPrompt:
        "NeoPay's standalone value (based on its own projected cash flows) is estimated at $300M. Cobalt expects $40M in cost synergies (NPV, from consolidating back-office operations) and $25M in revenue synergies (NPV, from cross-selling Cobalt's products to NeoPay's digitally-savvy customers).",
      question: {
        kind: "numeric",
        prompt: "Before integration costs and risk discount, what is the combined value (standalone + synergies), in $M?",
        answer: 365,
        explanation: "$300M + $40M + $25M = $365M.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "Integration costs (systems migration, redundancy costs) are estimated at $35M. Given the historical difficulty of bank-fintech integrations, the team applies a 15% risk discount to the total synergy value ($65M synergies × 15% = ~$10M discount).",
      question: {
        kind: "numeric",
        prompt: "What is the final recommended deal value, in $M? (Standalone + Synergies − Integration Costs − Risk Discount)",
        answer: 320,
        tolerance: 2,
        explanation: "$300M + $65M − $35M − $10M(≈) = $320M.",
      },
    },
    {
      id: "s4",
      interviewerPrompt:
        "NeoPay's founders are asking for $380M. What's your read on this gap, and what should Cobalt do?",
      question: {
        kind: "short-answer",
        prompt: "What's your recommendation regarding the $380M ask vs. your $320M valuation?",
        answer: [
          "the ask exceeds fair value, so negotiate down or walk away",
          "don't pay $380M, that's above the $320M estimate",
        ],
        explanation:
          "$380M is $60M above the team's $320M valuation — Cobalt should not simply accept this price. It should negotiate down, potentially by revisiting synergy assumptions together with NeoPay, or be willing to walk away if the gap can't be closed, since paying a large premium above assessed value erodes the deal's return.",
      },
    },
  ],
  finalPrompt: "Give your final M&A recommendation using Answer → Support → Risk → Next Step.",
  finalGuidance:
    "Strong answer: (Answer) Proceed with the acquisition, but only up to approximately $320M — do not meet NeoPay's $380M ask without further justification. (Support) A rigorous bottoms-up valuation (standalone value + synergies − integration costs − risk discount) supports $320M; the $60M gap to the ask is a meaningful premium that isn't currently justified by identified synergies. (Risk) Walking away risks losing a strategically valuable digital capability to a competitor; overpaying risks destroying shareholder value if synergies don't materialize as planned. (Next step) Enter negotiations anchored at $320M, and explore whether additional synergies (or a structured earn-out tied to actual synergy realization) could bridge the gap without Cobalt bearing all the risk upfront.",
};
