import type { Question } from "@/lib/types";
import { mc, open, selectAll } from "./helpers";

export const stMece: Question[] = [
  mc("st-mece", 1, "What does MECE stand for?", [
    "Mutually Exclusive, Collectively Exhaustive",
    "Multiple Excellent Case Examples",
    "Market Evaluation, Cost Estimation",
    "Mutually Exclusive, Constantly Evolving",
  ], 0, {
    explanation: "MECE describes a structure where categories don't overlap (mutually exclusive) and together cover the full problem (collectively exhaustive).",
    whyItMatters: "MECE is the single most repeated principle in case interview prep - and for good reason: overlapping or incomplete structures signal disorganized thinking.",
  }),
  mc("st-mece", 2, "Which breakdown of 'reasons a restaurant's profit fell' is MECE?", [
    "Revenue drivers (price, volume, mix) vs. Cost drivers (fixed, variable)",
    "Bad weather, bad luck, and bad managers",
    "Marketing problems and revenue problems",
    "Things related to food and things related to money",
  ], 0, {
    explanation: "Revenue vs. cost cleanly and completely partitions everything that affects profit, with no overlap - a textbook MECE split.",
    commonTrap: "Categories that overlap (like 'marketing problems' and 'revenue problems', which overlap heavily) or that don't cover everything.",
  }),
  mc("st-mece", 3, "A candidate proposes structuring a market entry case as: 'Is the market attractive? Can we win? Should the CEO make this decision alone?' What's wrong with this structure?", [
    "The third branch isn't a real analytical question - it doesn't help evaluate the market entry decision itself",
    "It has too many branches",
    "It's missing the word 'MECE'",
    "Nothing is wrong with it",
  ], 0, {
    explanation: "A branch must be analytically useful and relevant - 'who should decide' isn't a driver of whether entry makes sense, so it doesn't belong in the structure.",
    commonTrap: "Padding a structure with a branch that sounds structural but doesn't actually help analyze the problem.",
  }),
];

export const stIssueTree: Question[] = [
  open("st-issue-tree", 3, "Build a MECE issue tree (in outline/bullet form) for the question: 'Should this airline add a new international route from Chicago to Tokyo?'", {
    sampleAnswer: "1) Market attractiveness: demand for the route (business + leisure travel), growth trends, competitive intensity on the route. 2) Economics: expected revenue (seats × load factor × fare), costs (fuel, crew, airport fees, aircraft ownership), and expected profitability/payback. 3) Execution feasibility: aircraft availability, slot/gate access at both airports, regulatory approval, crew staffing and training. 4) Strategic fit: does this route support the airline's hub strategy and alliance network?",
    keywords: ["demand", "cost", "revenue", "feasibility", "competitive"],
    explanation: "A strong tree separates market attractiveness, unit economics, execution feasibility, and strategic fit - each branch MECE and directly relevant to the decision.",
    whyItMatters: "Issue trees are the visual/structural output of MECE thinking, and interviewers often ask you to sketch one before diving into any calculation.",
    hints: ["Start broad: is this opportunity attractive at all, before getting into specifics.", "Make sure your branches don't overlap.", "Include both revenue/cost economics and execution feasibility."],
    mistakeType: "structure",
    type: "structure-building",
  }),
  mc("st-issue-tree", 2, "What is the main purpose of an issue tree in a case interview?", [
    "To break a broad, ambiguous question into specific, analyzable sub-questions",
    "To make the case take longer",
    "To show off vocabulary",
    "To replace the need for any data analysis",
  ], 0, {
    explanation: "An issue tree turns one big fuzzy question into several smaller, answerable ones - each branch can then be investigated with data.",
  }),
];

export const stHypothesis: Question[] = [
  mc("st-hypothesis", 2, "What makes a good initial hypothesis in a case interview?", [
    "A specific, testable statement about what you believe is happening, based on the facts given so far",
    "A vague feeling with no basis in the case facts",
    "A guess that can never be proven wrong",
    "A list of every possible cause with no prioritization",
  ], 0, {
    explanation: "A good hypothesis is specific and testable - it gives you a clear direction to investigate rather than trying to explore everything at once.",
    whyItMatters: "Hypothesis-driven approaches let you work efficiently instead of exhaustively checking every branch of your structure equally.",
  }),
  mc("st-hypothesis", 3, "You hypothesize 'the profit decline is driven by rising costs, not falling revenue.' The data show revenue actually declined 15% while costs were flat. What should you do?", [
    "Reject or revise the hypothesis based on the data, and form a new one",
    "Ignore the data and keep pursuing the cost hypothesis",
    "Stop the analysis entirely",
    "Assume the data is wrong",
  ], 0, {
    explanation: "A hypothesis is meant to be updated or discarded when the data disagrees - clinging to a disproven hypothesis is a major red flag in an interview.",
    commonTrap: "Anchoring on your first hypothesis and searching for evidence to confirm it rather than following where the data actually leads.",
  }),
];

export const stPrioritization: Question[] = [
  selectAll("st-prioritization", 3, "When deciding which branch of your issue tree to investigate FIRST, which factors should influence prioritization?", [
    "Which branch is most likely to explain the biggest share of the problem",
    "Which branch you personally find most interesting, regardless of relevance",
    "Which branch has data readily available to test it",
    "Which branch, if confirmed, would most change your recommendation",
    "Alphabetical order of the branch names",
  ], [0, 2, 3], {
    explanation: "Prioritize by likely impact, testability (data availability), and how much confirming/rejecting it would change your recommendation - not by personal interest or arbitrary ordering.",
    whyItMatters: "Good prioritization is what makes a candidate feel efficient and business-savvy rather than mechanically working through a checklist.",
  }),
];
