import type { Question } from "@/lib/types";
import { mc, matching, selectAll } from "./helpers";

export const maSynergyTypes: Question[] = [
  matching("ma-synergy-types", 3, "Match each synergy type to its example.", [
    { left: "Cost synergy", right: "Combining two companies' back-office functions to eliminate duplicate overhead" },
    { left: "Revenue synergy", right: "Cross-selling the acquirer's products to the target's existing customer base" },
    { left: "Integration cost", right: "One-time expenses to combine IT systems, rebrand locations, and retrain staff" },
    { left: "Strategic fit", right: "How well the target's capabilities/assets complement the acquirer's existing strategy" },
  ], {
    explanation: "Distinguishing these categories is essential to building a credible M&A value estimate.",
    whyItMatters: "Interviewers frequently ask you to classify a specific synergy example into the right bucket.",
  }),
  mc("ma-synergy-types", 3, "Which is generally easier to estimate reliably: cost synergies or revenue synergies?", [
    "Cost synergies - they're typically more concrete and controllable (e.g., eliminating duplicate facilities)",
    "Revenue synergies - they're always guaranteed",
    "Both are equally easy to estimate with certainty",
    "Neither can ever be estimated",
  ], 0, {
    explanation: "Cost synergies (eliminating overlap) are usually more predictable and within the acquirer's control. Revenue synergies depend on customer behavior and are inherently more uncertain.",
    whyItMatters: "Experienced acquirers typically discount revenue synergy estimates more heavily than cost synergy estimates for exactly this reason.",
  }),
];

export const maDiligence: Question[] = [
  selectAll("ma-diligence-questions", 3, "Which of the following are important questions to investigate during M&A due diligence?", [
    "Will key customers of the target stay after the acquisition, or might some leave?",
    "What is the target's standalone financial performance and trend?",
    "What color is the target CEO's office?",
    "Are there major regulatory/antitrust hurdles to the deal?",
    "How compatible are the two companies' cultures?",
    "What is the purchase price relative to standalone + synergy value?",
  ], [0, 1, 3, 4, 5], {
    explanation: "Customer retention risk, standalone financials, regulatory risk, cultural fit, and price-vs-value are all core M&A diligence questions.",
    whyItMatters: "This is the practical checklist interviewers expect you to reference in M&A cases.",
  }),
  mc("ma-diligence-questions", 4, "An acquirer pays a purchase price ABOVE standalone value + realistic synergies. What does this imply?", [
    "The deal likely destroys value for the acquirer's shareholders, unless there are synergies not yet accounted for",
    "The deal is automatically a good idea",
    "Purchase price is irrelevant to deal quality",
    "The target company made an error in its own valuation",
  ], 0, {
    explanation: "If price exceeds standalone value plus credible synergies, the acquirer is overpaying relative to the value it can capture - a red flag for the deal.",
    commonTrap: "Evaluating a deal only on strategic rationale ('it's a good fit') without checking whether the price paid is justified by the value equation.",
  }),
];
