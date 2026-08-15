import type { Question } from "@/lib/types";
import { mc, ordering, selectAll, open } from "./helpers";

export const profDiagnoseFramework: Question[] = [
  ordering("prof-diagnose-framework", 2, "Put the standard profitability diagnosis approach in the correct order.", [
    "Confirm profit = Revenue − Cost, and identify whether the problem is on the revenue side, cost side, or both",
    "Break revenue into Price × Volume × Mix, and cost into Fixed vs. Variable",
    "Segment further by customer, product, geography, or time period to isolate WHERE the problem is concentrated",
    "Only after diagnosing the root cause, propose recommendations",
  ], [0, 1, 2, 3], {
    explanation: "Always diagnose top-down: confirm the framework, break into drivers, segment to isolate the issue, THEN recommend - never jump straight to solutions.",
    whyItMatters: "This is the core discipline tested in every profitability case - interviewers actively penalize jumping to recommendations too early.",
  }),
  mc("prof-diagnose-framework", 1, "A case says 'client profit fell 30% last year - what's going on?' What should you do FIRST?", [
    "Ask clarifying questions and lay out a structure before requesting data",
    "Immediately guess that costs must have risen",
    "Recommend cutting costs by 30%",
    "Ask for the CEO's opinion",
  ], 0, {
    explanation: "Before diving into any specific hypothesis, take a moment to structure your approach (e.g., revenue vs. cost) and clarify the question.",
    commonTrap: "Jumping straight to a specific cause without first laying out a MECE structure.",
  }),
  selectAll("prof-diagnose-framework", 3, "A retailer's profit fell. Which of the following are valid REVENUE-side hypotheses to investigate?", [
    "Average price per unit declined",
    "Total units sold declined",
    "Raw material costs increased",
    "Product mix shifted toward lower-margin items",
    "Store rent increased",
  ], [0, 1, 3], {
    explanation: "Price, volume, and mix are revenue-side drivers. Material costs and rent are cost-side drivers, not revenue drivers.",
    commonTrap: "Mixing cost-side and revenue-side hypotheses together without distinguishing which bucket they belong to.",
  }),
];

export const profDriverType: Question[] = [
  mc("prof-driver-type", 2, "Store rent increasing is best classified as a change in:", [
    "Fixed cost",
    "Price",
    "Volume",
    "Mix",
  ], 0, {
    explanation: "Rent doesn't change with sales volume, making it a fixed cost driver.",
  }),
  mc("prof-driver-type", 2, "A shift toward customers buying the premium (higher-margin) product line is best classified as a change in:", [
    "Mix",
    "Fixed cost",
    "Variable cost per unit",
    "None of the above - mix doesn't affect profit",
  ], 0, {
    explanation: "A shift in which products customers buy (without changing individual prices/costs) is a mix effect.",
  }),
];

export const profSegmentationLenses: Question[] = [
  selectAll("prof-segmentation-lenses", 2, "When a company's profit falls, which lenses are useful for segmenting the analysis to find WHERE the problem is concentrated?", [
    "By customer segment",
    "By product line",
    "By geography",
    "By the CEO's tenure",
    "By channel",
    "By time period",
  ], [0, 1, 2, 4, 5], {
    explanation: "Customer, product, geography, channel, and time period are all standard, useful segmentation lenses for profitability diagnosis. CEO tenure isn't a business driver.",
  }),
  open("prof-segmentation-lenses", 4, "A national retail chain's overall profit fell 5% last year. Corporate revenue and costs, in aggregate, look unremarkable. What would you ask for next, and why?", {
    sampleAnswer: "I'd ask to segment the P&L by region or by store, since an aggregate 5% decline could be hiding a small number of severely underperforming locations offset by stable or growing ones elsewhere. Segmenting reveals whether this is a broad, company-wide issue or a concentrated problem in specific stores/regions, which leads to very different recommendations.",
    keywords: ["segment", "store", "region", "concentrated", "average", "masking"],
    explanation: "Aggregate numbers can hide concentrated problems - always ask to cut the data by a relevant dimension (store, region, product) before concluding the issue is company-wide.",
    whyItMatters: "This 'don't trust the average' instinct is one of the most valuable habits in profitability cases.",
    hints: ["An average can hide large variance underneath it.", "Think about which dimension (store, region, product) might reveal a concentrated problem."],
    mistakeType: "structure",
  }),
];

export const profCaseQuestions: Question[] = [
  open("prof-case-mini", 4, "Client: a regional grocery chain. Operating margin fell from 6% to 2% over two years, while revenue stayed flat. Lay out your structure for investigating this (in bullet form).", {
    sampleAnswer: "1) Confirm Profit = Revenue − Cost; since revenue is flat, the issue is cost-side. 2) Break costs into Fixed (rent, salaries) vs. Variable (COGS, utilities). 3) Segment by store to see if the cost increase is company-wide or concentrated in specific locations. 4) Check for one-time items (e.g., a lawsuit, a write-off) vs. structural cost increases (e.g., wage inflation, higher COGS from suppliers). 5) Prioritize investigating the largest cost line items first.",
    keywords: ["cost", "fixed", "variable", "segment", "store", "structure"],
    explanation: "Since revenue is stated as flat, a strong structure immediately narrows focus to the cost side, then breaks costs into fixed/variable and segments to localize the issue.",
    whyItMatters: "Recognizing when the case has already ruled out one branch (revenue, here) for you saves significant time.",
    hints: ["The prompt already tells you revenue is flat - use that to narrow your structure immediately.", "Break costs into fixed and variable.", "Consider whether the change is broad-based or concentrated."],
    mistakeType: "structure",
  }),
];
