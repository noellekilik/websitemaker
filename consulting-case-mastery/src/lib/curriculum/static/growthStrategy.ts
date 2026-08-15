import type { Question } from "@/lib/types";
import { mc, matching, selectAll } from "./helpers";

export const gsAnsoffMatrix: Question[] = [
  matching("gs-ansoff-matrix", 2, "Match each growth strategy to its Ansoff Matrix quadrant (Current/New Products × Current/New Markets).", [
    { left: "Market penetration", right: "Current products, current markets - sell more of what you have to who you already serve" },
    { left: "Product development", right: "New products, current markets - launch something new for your existing customers" },
    { left: "Market development", right: "Current products, new markets - take what you have to new customers or geographies" },
    { left: "Diversification", right: "New products, new markets - the highest-risk growth strategy" },
  ], {
    explanation: "The Ansoff Matrix is a simple 2x2 that categorizes growth strategies by product newness and market newness.",
    whyItMatters: "This framework gives you an instant menu of 4 growth strategy types whenever a case asks 'how should this company grow?'",
  }),
  mc("gs-ansoff-matrix", 3, "A grocery delivery app launches a new meal-kit product for its existing customer base. This is an example of:", [
    "Product development",
    "Market penetration",
    "Market development",
    "Diversification",
  ], 0, {
    explanation: "A new product sold to the existing customer base is product development (new product, current market).",
  }),
  mc("gs-ansoff-matrix", 3, "Diversification (new products AND new markets simultaneously) is generally considered the:", [
    "Riskiest growth strategy of the four",
    "Safest growth strategy of the four",
    "Only strategy available to startups",
    "Same as market penetration",
  ], 0, {
    explanation: "Diversification carries the most uncertainty because the company has neither product nor market familiarity to lean on.",
  }),
];

export const gsGrowthLevers: Question[] = [
  selectAll("gs-growth-levers", 2, "Which of the following are valid strategic growth levers?", [
    "Entering new geographies",
    "Forming partnerships",
    "Pursuing acquisitions",
    "Filing routine tax paperwork",
    "Launching new products",
    "Improving retention of current customers",
  ], [0, 1, 2, 4, 5], {
    explanation: "Geography expansion, partnerships, M&A, new products, and retention are all legitimate growth levers. Tax paperwork is routine compliance, not a growth strategy.",
  }),
  mc("gs-growth-levers", 2, "What is the key difference between 'organic' and 'inorganic' growth?", [
    "Organic growth comes from the business's own operations (new products, more customers); inorganic growth comes from M&A or partnerships",
    "Organic growth only applies to food companies",
    "Inorganic growth is always faster and cheaper than organic",
    "There is no meaningful difference",
  ], 0, {
    explanation: "Organic growth is internally generated; inorganic growth comes from acquiring or partnering with other businesses.",
  }),
];

export const gsCannibalization: Question[] = [
  mc("gs-cannibalization", 3, "A retailer opens a new store two blocks from an existing one. Sales at the new store are strong, but sales at the older store drop by a similar amount. This is an example of:", [
    "Cannibalization - the new store is taking sales from the existing store rather than creating net-new demand",
    "Market development",
    "Cost synergy",
    "Diversification",
  ], 0, {
    explanation: "Cannibalization occurs when a new offering (product, store, channel) steals sales from the company's own existing offerings instead of generating incremental demand.",
    whyItMatters: "Cannibalization is a critical check in any 'should we launch X' case - net NEW value matters, not just gross sales at the new offering.",
  }),
  mc("gs-cannibalization", 4, "When evaluating whether to launch a new product, why is estimating cannibalization important?", [
    "It determines whether the launch creates truly incremental (net new) profit, or just shifts existing profit around",
    "It has no effect on the profit calculation",
    "It only matters for pricing decisions, not launch decisions",
    "It is only relevant for international expansion",
  ], 0, {
    explanation: "If a large share of new-product sales come from existing customers switching away from another product you sell, the TRUE incremental benefit is much smaller than gross new-product sales suggest.",
    commonTrap: "Evaluating a launch based on its gross sales/profit without netting out cannibalized sales from existing products.",
  }),
];
