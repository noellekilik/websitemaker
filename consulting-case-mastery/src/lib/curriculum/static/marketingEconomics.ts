import type { Question } from "@/lib/types";
import { mc, matching, open } from "./helpers";

export const mktgFunnelMetrics: Question[] = [
  matching("mktg-funnel-metrics", 2, "Match each marketing metric to its definition.", [
    { left: "CPL (Cost Per Lead)", right: "Marketing spend divided by the number of leads generated" },
    { left: "CPA (Cost Per Acquisition)", right: "Marketing spend divided by the number of customers actually acquired" },
    { left: "Conversion rate", right: "The percentage of leads (or visitors) that become paying customers" },
    { left: "ROAS (Return on Ad Spend)", right: "Revenue generated divided by advertising spend" },
  ], {
    explanation: "These four metrics together describe the funnel from spend → leads → conversion → paying customers → revenue.",
    whyItMatters: "Marketing economics cases require fluency in this vocabulary to evaluate channel performance.",
  }),
  mc("mktg-funnel-metrics", 2, "A campaign generates 1,000 leads at a cost of $5,000, and 200 of those leads become customers. What is CPA?", [
    "$25 (=$5,000 / 200 customers)",
    "$5 (=$5,000 / 1,000 leads)",
    "$200",
    "$1,000",
  ], 0, {
    explanation: "CPA = Total Spend / Customers Acquired = $5,000 / 200 = $25. (Note: $5 would be CPL, cost per LEAD, not per acquisition.)",
    commonTrap: "Confusing CPL (cost per lead) with CPA (cost per acquired customer) - they use different denominators.",
  }),
  mc("mktg-funnel-metrics", 3, "ROAS of 4.0x means:", [
    "Every $1 of ad spend generated $4 of revenue",
    "Every $4 of ad spend generated $1 of revenue",
    "The campaign lost money",
    "The campaign has a 4% conversion rate",
  ], 0, {
    explanation: "ROAS = Revenue / Ad Spend, so a 4.0x ROAS means $4 of revenue for every $1 spent.",
  }),
];

export const mktgIncrementality: Question[] = [
  mc("mktg-incrementality", 3, "What does 'incrementality' measure in marketing?", [
    "How much of the observed outcome (sales, sign-ups) was actually CAUSED by the marketing activity, versus what would have happened anyway",
    "The total number of ads shown",
    "The cost per impression",
    "The number of marketing employees",
  ], 0, {
    explanation: "Incrementality isolates the TRUE causal lift from a marketing activity, separate from customers who would have converted regardless (e.g., via a branded search ad for someone already about to buy).",
    whyItMatters: "Without measuring incrementality, a company can dramatically overstate the value of a marketing channel.",
  }),
  mc("mktg-incrementality", 4, "A retailer notices that customers who click a branded search ad convert at 40%. Why might this OVERSTATE the ad's true incremental value?", [
    "Many of those customers were likely already planning to buy and would have converted anyway, ad or not",
    "40% conversion is always accurate and never overstated",
    "Branded search ads have no cost",
    "This proves the ad channel should get more budget with no further analysis",
  ], 0, {
    explanation: "Branded search often captures 'already-converting' demand rather than creating new demand - a classic incrementality trap in channel evaluation.",
    commonTrap: "Attributing a conversion entirely to the last touchpoint (the ad click) without asking whether the customer would have converted anyway.",
  }),
];

export const mktgChannelDecision: Question[] = [
  open("mktg-channel-decision", 4, "A company has $1M in incremental marketing budget to allocate. Paid search has LTV:CAC of 5:1 but is nearing saturation (diminishing returns at higher spend). Social media has LTV:CAC of 3:1 with lots of room to scale. How would you decide where to allocate the budget?", {
    sampleAnswer: "I wouldn't allocate purely on the current LTV:CAC ratio - I'd look at the MARGINAL return of the next dollar spent in each channel. Since paid search is saturating, additional dollars there likely earn a declining ratio, while social media has more room to scale efficiently. A reasonable approach is to keep search spend near its current efficient level and direct incremental budget to social until its marginal LTV:CAC also approaches the point of diminishing returns, testing in increments rather than moving the full $1M at once.",
    keywords: ["marginal", "saturation", "diminishing returns", "test", "incremental"],
    explanation: "Average LTV:CAC doesn't reveal the MARGINAL return on the next dollar - a channel with a lower average ratio but more room to scale can be the better place for incremental spend.",
    whyItMatters: "This marginal-vs-average distinction is a favorite twist in marketing economics cases.",
    hints: ["Don't just compare the current average LTV:CAC ratios directly.", "Think about what happens to the ratio as you spend MORE in each channel (diminishing returns).", "Consider testing incrementally rather than committing the whole budget to one channel."],
    mistakeType: "business-judgment",
  }),
];
