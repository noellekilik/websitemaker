import type { Question } from "@/lib/types";
import { mc, ordering, matching, selectAll } from "./helpers";

export const meFourQuestions: Question[] = [
  ordering("me-four-questions", 2, "Put the four core market entry questions in the standard logical order.", [
    "Is the market attractive? (size, growth, competitive intensity)",
    "Can we win? (right to win, capabilities, competitive advantage)",
    "Will the economics work? (entry costs, expected returns, payback)",
    "Can we execute? (operational, regulatory, and organizational feasibility)",
  ], [0, 1, 2, 3], {
    explanation: "Start broad (is the market even worth entering?) before narrowing to competitive position, then economics, then execution feasibility.",
    whyItMatters: "This four-question structure is the backbone of nearly every market entry / new-market case.",
  }),
  mc("me-four-questions", 1, "\"Does the client have a distinctive capability or asset that would let them compete effectively in this new market?\" This question maps to which of the four core market entry questions?", [
    "Can we win?",
    "Is the market attractive?",
    "Will the economics work?",
    "Can we execute?",
  ], 0, {
    explanation: "Distinctive capability / competitive advantage is squarely a 'can we win' question, separate from whether the market itself is attractive.",
  }),
  mc("me-four-questions", 2, "A market is large, growing, and has few competitors - but the client has no relevant capabilities or brand recognition there. What should the client most likely conclude?", [
    "The market is attractive, but the client may not be well positioned to WIN in it without building new capabilities or partnering",
    "The client should enter immediately with no further analysis",
    "Market attractiveness is irrelevant if the client wants to enter",
    "The client should ignore the market entirely without further analysis",
  ], 0, {
    explanation: "Market attractiveness and the client's right to win are separate questions - a great market doesn't guarantee the client can capture value in it.",
  }),
];

export const meEntryModes: Question[] = [
  matching("me-entry-modes", 3, "Match each market entry mode to its description.", [
    { left: "Organic build", right: "The company builds its own operations from scratch in the new market" },
    { left: "Acquisition", right: "The company buys an existing player already operating in the market" },
    { left: "Joint venture", right: "The company partners with a local firm, sharing ownership, risk, and control" },
    { left: "Licensing/franchising", right: "The company allows a local partner to use its brand/model for a fee, with minimal direct investment" },
    { left: "Pilot entry", right: "The company tests the market at small scale before committing to full-scale entry" },
  ], {
    explanation: "These represent the main spectrum of entry modes, ranging from full control (organic build, acquisition) to shared/low-control approaches (JV, licensing).",
    whyItMatters: "Comparing entry modes on speed, control, cost, and risk is a common follow-up in market entry cases.",
  }),
  mc("me-entry-modes", 3, "A company wants to enter a new country quickly, needs local regulatory relationships, and is willing to share control. Which entry mode best fits?", [
    "Joint venture",
    "Organic build from scratch",
    "Doing nothing",
    "IPO",
  ], 0, {
    explanation: "A joint venture is the classic solution when speed and local relationships/regulatory navigation matter more than full control.",
  }),
  mc("me-entry-modes", 3, "Which is a key risk of entering via acquisition, versus organic build?", [
    "Integration risk - combining systems, culture, and operations of two companies can be costly and disruptive",
    "Acquisitions are always slower than organic build",
    "Acquisitions never require any capital",
    "There is no meaningful risk difference",
  ], 0, {
    explanation: "Acquisitions are typically faster than organic build, but carry significant integration risk (culture clashes, system integration, customer attrition).",
  }),
];

export const meRiskFactors: Question[] = [
  selectAll("me-risk-factors", 3, "When evaluating international market entry, which of the following are important risk factors to consider?", [
    "Currency risk",
    "Regulatory and tariff requirements",
    "Local competition",
    "The client's internal email signature format",
    "Supply chain and distribution feasibility",
    "Cultural/localization fit of the product",
  ], [0, 1, 2, 4, 5], {
    explanation: "Currency, regulation/tariffs, competition, supply chain, and localization are all classic international entry risk factors.",
  }),
  mc("me-risk-factors", 2, "A company earns revenue in a foreign currency that depreciates sharply against its home currency. What type of risk did it experience?", [
    "Currency risk",
    "Regulatory risk",
    "Supply chain risk",
    "Cannibalization risk",
  ], 0, {
    explanation: "Currency (FX) risk occurs when exchange rate movements erode the value of foreign earnings when converted back to the home currency.",
  }),
];

export const meBuildVsBuy: Question[] = [
  mc("me-build-vs-buy", 3, "A company needs to enter a market FAST and has ample capital, but limited internal expertise in that market. What does this favor?", [
    "Buy (acquisition) over build",
    "Build (organic) over buy",
    "Neither approach is viable",
    "Waiting five years to decide",
  ], 0, {
    explanation: "Speed + capital + limited internal expertise is the classic profile favoring acquisition (buying existing capability) over slower organic build.",
  }),
  mc("me-build-vs-buy", 3, "Which factor most favors BUILDING organically instead of acquiring?", [
    "The company wants full control over culture, brand, and long-term strategic direction",
    "The company needs to enter within the next 3 months",
    "No suitable acquisition targets have capital constraints",
    "The company has no relevant capabilities at all",
  ], 0, {
    explanation: "Organic build preserves full control and lets the company shape the new business exactly to its standards, at the cost of speed.",
  }),
];
