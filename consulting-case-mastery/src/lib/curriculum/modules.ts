import type { Module, Skill } from "@/lib/types";

export const MODULES: Module[] = [
  { id: "mental-math", title: "Mental Math Foundations", description: "Percentages, fractions, ratios, and fast arithmetic - the raw speed every case requires.", order: 1, color: "#2563eb" },
  { id: "case-math", title: "Case Math", description: "The core formulas used in almost every case: profit, margin, market share, contribution, break-even, and more.", order: 2, color: "#1d4ed8" },
  { id: "business-fundamentals", title: "Business Fundamentals", description: "Revenue, cost, profit, margin types, and cost structure - the vocabulary of business.", order: 3, color: "#0891b2" },
  { id: "segmentation", title: "Customer Segmentation", description: "How and why businesses divide customers into meaningful groups.", order: 4, color: "#0d9488" },
  { id: "revenue-growth", title: "Increasing Revenue", description: "The full menu of levers a business can pull to grow revenue.", order: 5, color: "#059669" },
  { id: "profitability", title: "Profitability Cases", description: "Diagnosing profit problems by breaking revenue and cost into their drivers.", order: 6, color: "#16a34a" },
  { id: "market-sizing", title: "Market Sizing", description: "Top-down and bottom-up estimation, assumption-building, and sanity-checking.", order: 7, color: "#65a30d" },
  { id: "growth-strategy", title: "Growth Strategy", description: "The Ansoff matrix, growth levers, and organic vs. inorganic growth.", order: 8, color: "#ca8a04" },
  { id: "market-entry", title: "Market Entry & Global Expansion", description: "The four core questions for entering a new market, and how to choose an entry mode.", order: 9, color: "#d97706" },
  { id: "pricing", title: "Pricing", description: "Cost-, competitor-, and value-based pricing, elasticity, and the pricing profit equation.", order: 10, color: "#ea580c" },
  { id: "marketing-economics", title: "Marketing Economics", description: "CAC, LTV, ROAS, and how to evaluate marketing channel investment.", order: 11, color: "#dc2626" },
  { id: "operations", title: "Operations", description: "Bottlenecks, throughput, utilization, yield, and process vocabulary.", order: 12, color: "#e11d48" },
  { id: "ma-investment", title: "M&A / Investment", description: "Standalone value, synergies, integration costs, and deal evaluation.", order: 13, color: "#be185d" },
  { id: "exhibits", title: "Exhibit Interpretation", description: "A four-step method for reading charts and tables fast and accurately.", order: 14, color: "#9333ea" },
  { id: "structuring", title: "Case Structuring", description: "MECE issue trees, hypotheses, and prioritization for ambiguous problems.", order: 15, color: "#7c3aed" },
  { id: "brainstorming", title: "Brainstorming", description: "Category-first idea generation under time pressure.", order: 16, color: "#6366f1" },
  { id: "synthesis", title: "Synthesis", description: "Turning a calculation into a business insight - the 'so what.'", order: 17, color: "#4f46e5" },
  { id: "recommendations", title: "Final Recommendations", description: "Answer-first structure: recommendation, support, risk, next step.", order: 18, color: "#4338ca" },
  { id: "industry-intuition", title: "Industry Intuition", description: "How ten major industries make money, and their key drivers and KPIs.", order: 19, color: "#334155" },
  { id: "behavioral", title: "Behavioral Interviews", description: "STAR+ stories for the most common behavioral prompts.", order: 20, color: "#475569" },
];

export const SKILLS: Skill[] = [
  // ---------------- Module 1: Mental Math Foundations ----------------
  { id: "mm-percent-of-number", moduleId: "mental-math", code: "A.1", name: "Percent of a Number", shortDescription: "Finding X% of a value quickly." },
  { id: "mm-percent-increase", moduleId: "mental-math", code: "A.2", name: "Percent Increase", shortDescription: "Calculating growth from an old value to a new value." },
  { id: "mm-percent-decrease", moduleId: "mental-math", code: "A.3", name: "Percent Decrease", shortDescription: "Calculating decline from an old value to a new value." },
  { id: "mm-percent-points-vs-change", moduleId: "mental-math", code: "A.4", name: "Percentage Points vs. Percent Change", shortDescription: "The classic distinction interviewers love to test." },
  { id: "mm-fraction-to-percent", moduleId: "mental-math", code: "A.5", name: "Fractions to Percentages", shortDescription: "Converting fractions to percent form." },
  { id: "mm-percent-to-fraction", moduleId: "mental-math", code: "A.6", name: "Percentages to Fractions", shortDescription: "Converting percentages back to simplified fractions." },
  { id: "mm-key-fractions", moduleId: "mental-math", code: "A.7", name: "Key Fraction-Percent Anchors", shortDescription: "Memorizing 1/3, 1/8, and other high-frequency conversions." },
  { id: "mm-decimals", moduleId: "mental-math", code: "B.1", name: "Decimals", shortDescription: "Converting fractions to decimals fluently." },
  { id: "mm-ratios", moduleId: "mental-math", code: "B.2", name: "Ratios", shortDescription: "Scaling and splitting quantities by a given ratio." },
  { id: "mm-proportions", moduleId: "mental-math", code: "B.3", name: "Proportions", shortDescription: "Scaling a known rate to a new population size." },
  { id: "mm-unit-rates", moduleId: "mental-math", code: "B.4", name: "Unit Rates", shortDescription: "Expressing a quantity 'per' some base unit." },
  { id: "mm-mental-multiplication", moduleId: "mental-math", code: "C.1", name: "Mental Multiplication", shortDescription: "Multiplying 2-digit numbers without a calculator." },
  { id: "mm-mental-division", moduleId: "mental-math", code: "C.2", name: "Mental Division", shortDescription: "Dividing quickly using round-number anchors." },
  { id: "mm-rounding", moduleId: "mental-math", code: "C.3", name: "Rounding", shortDescription: "Rounding to a target place value." },
  { id: "mm-estimation", moduleId: "mental-math", code: "C.4", name: "Estimation", shortDescription: "Getting directionally right, fast, instead of exact." },
  { id: "mm-business-notation", moduleId: "mental-math", code: "D.1", name: "Business Notation (K / M / B)", shortDescription: "Converting between thousands, millions, and billions." },

  // ---------------- Module 2: Case Math ----------------
  { id: "cm-profit-formula", moduleId: "case-math", code: "A.1", name: "Profit = Revenue − Cost", shortDescription: "The single most important equation in casing." },
  { id: "cm-revenue-formula", moduleId: "case-math", code: "A.2", name: "Revenue = Price × Volume", shortDescription: "The starting point for any revenue diagnosis." },
  { id: "cm-market-share", moduleId: "case-math", code: "A.3", name: "Market Share", shortDescription: "Company sales as a fraction of total market sales." },
  { id: "cm-margin", moduleId: "case-math", code: "A.4", name: "Margin", shortDescription: "Profit as a percent of revenue." },
  { id: "cm-growth-rate", moduleId: "case-math", code: "A.5", name: "Growth Rate", shortDescription: "(New − Old) / Old - used constantly." },
  { id: "cm-contribution-per-unit", moduleId: "case-math", code: "B.1", name: "Contribution per Unit", shortDescription: "Price minus variable cost." },
  { id: "cm-contribution-margin-pct", moduleId: "case-math", code: "B.2", name: "Contribution Margin %", shortDescription: "Contribution as a percent of price." },
  { id: "cm-breakeven-units", moduleId: "case-math", code: "B.3", name: "Break-even Units", shortDescription: "Fixed cost divided by contribution per unit." },
  { id: "cm-utilization", moduleId: "case-math", code: "B.4", name: "Utilization", shortDescription: "Actual output over capacity." },
  { id: "cm-payback", moduleId: "case-math", code: "B.5", name: "Payback Period", shortDescription: "Investment divided by annual benefit." },
  { id: "cm-retention-churn", moduleId: "case-math", code: "B.6", name: "Retention & Churn", shortDescription: "Retention = 1 − Churn." },
  { id: "cm-yield", moduleId: "case-math", code: "B.7", name: "Yield", shortDescription: "Good output over total input." },
  { id: "cm-weighted-average", moduleId: "case-math", code: "C.1", name: "Weighted Averages", shortDescription: "Why you can't just average two rates with different weights." },
  { id: "cm-revenue-per-customer", moduleId: "case-math", code: "C.2", name: "Revenue per Customer", shortDescription: "Normalizing revenue by customer count." },
  { id: "cm-cost-per-customer", moduleId: "case-math", code: "C.3", name: "Cost per Customer", shortDescription: "Normalizing cost by customer count." },
  { id: "cm-revenue-per-store", moduleId: "case-math", code: "C.4", name: "Revenue per Store", shortDescription: "Normalizing revenue by store/location count." },
  { id: "cm-profit-per-location", moduleId: "case-math", code: "C.5", name: "Profit per Location", shortDescription: "Moving between per-location and company-wide totals." },
  { id: "cm-price-volume-mix", moduleId: "case-math", code: "C.6", name: "Price-Volume Relationships", shortDescription: "Isolating how much of a revenue change came from price vs. volume." },

  // ---------------- Module 3: Business Fundamentals ----------------
  { id: "bf-revenue-cost-profit", moduleId: "business-fundamentals", code: "A.1", name: "Revenue, Cost & Profit", shortDescription: "The three most basic terms in business." },
  { id: "bf-margin-types", moduleId: "business-fundamentals", code: "A.2", name: "Gross vs. Operating Margin", shortDescription: "The layers between revenue and net profit." },
  { id: "bf-cogs-opex-sga", moduleId: "business-fundamentals", code: "A.3", name: "COGS, OpEx & SG&A", shortDescription: "Classifying costs correctly." },
  { id: "bf-ebitda", moduleId: "business-fundamentals", code: "A.4", name: "EBITDA (Conceptual)", shortDescription: "Operating profitability before financing and accounting effects." },
  { id: "bf-cost-structure", moduleId: "business-fundamentals", code: "B.1", name: "Fixed, Variable & Semi-Variable Costs", shortDescription: "How costs behave as volume changes." },
  { id: "bf-business-model", moduleId: "business-fundamentals", code: "B.2", name: "Business Model Basics", shortDescription: "Customer, value proposition, revenue model, cost structure." },

  // ---------------- Module 4: Customer Segmentation ----------------
  { id: "seg-dimensions", moduleId: "segmentation", code: "A.1", name: "Segmentation Dimensions", shortDescription: "Age, income, geography, behavior, and more." },
  { id: "seg-b2b-vs-b2c", moduleId: "segmentation", code: "A.2", name: "B2B vs. B2C", shortDescription: "How business and consumer sales differ." },
  { id: "seg-mix-effects", moduleId: "segmentation", code: "B.1", name: "Mix Effects", shortDescription: "Why an average can change even when nothing individually changed." },
  { id: "seg-customer-product-mix", moduleId: "segmentation", code: "B.2", name: "Customer, Product, Channel & Payer Mix", shortDescription: "Applying mix thinking to real business scenarios." },

  // ---------------- Module 5: Increasing Revenue ----------------
  { id: "rg-levers", moduleId: "revenue-growth", code: "A.1", name: "Revenue Growth Levers", shortDescription: "The full menu: customers, frequency, basket size, price." },
  { id: "rg-levers-upsell", moduleId: "revenue-growth", code: "A.2", name: "Upsell, Cross-sell & Share of Wallet", shortDescription: "Growing revenue from existing customers." },
  { id: "rg-retention-acquisition", moduleId: "revenue-growth", code: "A.3", name: "Retention vs. Acquisition", shortDescription: "Weighing the two big growth strategies against each other." },

  // ---------------- Module 6: Profitability Cases ----------------
  { id: "prof-diagnose-framework", moduleId: "profitability", code: "A.1", name: "Diagnosis Before Recommendation", shortDescription: "The disciplined order of operations for profit cases." },
  { id: "prof-driver-type", moduleId: "profitability", code: "A.2", name: "Classifying Profit Drivers", shortDescription: "Price, volume, mix, fixed cost, or variable cost?" },
  { id: "prof-segmentation-lenses", moduleId: "profitability", code: "B.1", name: "Segmentation Lenses for Profit Problems", shortDescription: "Customer, product, geography, channel, time." },
  { id: "prof-case-mini", moduleId: "profitability", code: "B.2", name: "Applied Profitability Structuring", shortDescription: "Putting the framework to work on a realistic scenario." },

  // ---------------- Module 7: Market Sizing ----------------
  { id: "ms-top-down", moduleId: "market-sizing", code: "A.1", name: "Top-Down Sizing", shortDescription: "Starting from a known total and narrowing down." },
  { id: "ms-bottom-up", moduleId: "market-sizing", code: "A.2", name: "Bottom-Up Sizing", shortDescription: "Population → relevant population → users → frequency → revenue." },
  { id: "ms-population-based", moduleId: "market-sizing", code: "B.1", name: "Population-Based Sizing", shortDescription: "Anchoring on total population." },
  { id: "ms-household-based", moduleId: "market-sizing", code: "B.2", name: "Household-Based Sizing", shortDescription: "For products bought once per household." },
  { id: "ms-customer-based", moduleId: "market-sizing", code: "B.3", name: "Customer-Based Sizing", shortDescription: "Anchoring on a company's existing customer base." },
  { id: "ms-store-based", moduleId: "market-sizing", code: "B.4", name: "Store-Based Sizing", shortDescription: "Stores × traffic × attach rate × price." },
  { id: "ms-capacity-based", moduleId: "market-sizing", code: "B.5", name: "Capacity-Based Sizing", shortDescription: "Seats/beds/machines × throughput × utilization." },
  { id: "ms-assumption-building", moduleId: "market-sizing", code: "C.1", name: "Rounded Case Assumptions", shortDescription: "A small set of memorized anchors for fast sizing." },
  { id: "ms-sanity-checking", moduleId: "market-sizing", code: "C.2", name: "Sanity Checking", shortDescription: "Pressure-testing your own estimate before presenting it." },
  { id: "ms-triangulation", moduleId: "market-sizing", code: "C.3", name: "Triangulation", shortDescription: "Cross-checking two independent sizing methods." },

  // ---------------- Module 8: Growth Strategy ----------------
  { id: "gs-ansoff-matrix", moduleId: "growth-strategy", code: "A.1", name: "The Ansoff Matrix", shortDescription: "Penetration, product development, market development, diversification." },
  { id: "gs-growth-levers", moduleId: "growth-strategy", code: "A.2", name: "Strategic Growth Levers", shortDescription: "Organic vs. inorganic growth options." },
  { id: "gs-cannibalization", moduleId: "growth-strategy", code: "B.1", name: "Cannibalization", shortDescription: "When a new offering steals sales from your own existing offering." },

  // ---------------- Module 9: Market Entry ----------------
  { id: "me-four-questions", moduleId: "market-entry", code: "A.1", name: "The Four Core Questions", shortDescription: "Attractive? Can we win? Economics work? Can we execute?" },
  { id: "me-entry-modes", moduleId: "market-entry", code: "A.2", name: "Entry Modes", shortDescription: "Build, buy, joint venture, licensing, or pilot." },
  { id: "me-risk-factors", moduleId: "market-entry", code: "B.1", name: "International Entry Risk Factors", shortDescription: "Currency, regulation, supply chain, and localization." },
  { id: "me-build-vs-buy", moduleId: "market-entry", code: "B.2", name: "Build vs. Buy", shortDescription: "When to build organically vs. acquire." },

  // ---------------- Module 10: Pricing ----------------
  { id: "pr-pricing-profit-calc", moduleId: "pricing", code: "A.1", name: "The Pricing Profit Equation", shortDescription: "(Price − Variable Cost) × Volume − Fixed Cost." },
  { id: "pr-price-change-impact", moduleId: "pricing", code: "A.2", name: "Price Change Impact", shortDescription: "Weighing a price move against its volume effect." },
  { id: "pr-strategies", moduleId: "pricing", code: "B.1", name: "Cost-, Competitor- & Value-Based Pricing", shortDescription: "The three classic pricing philosophies." },
  { id: "pr-floor-ceiling", moduleId: "pricing", code: "B.2", name: "Price Floor & Value Ceiling", shortDescription: "The defensible range for setting a price." },
  { id: "pr-elasticity", moduleId: "pricing", code: "B.3", name: "Price Elasticity (Concept)", shortDescription: "How sensitive demand is to a price change." },
  { id: "pr-segment-pricing", moduleId: "pricing", code: "C.1", name: "Segment Pricing", shortDescription: "Charging different prices to different willingness-to-pay groups." },

  // ---------------- Module 11: Marketing Economics ----------------
  { id: "mktg-cac", moduleId: "marketing-economics", code: "A.1", name: "Customer Acquisition Cost (CAC)", shortDescription: "Spend divided by new customers acquired." },
  { id: "mktg-ltv", moduleId: "marketing-economics", code: "A.2", name: "Lifetime Value (LTV)", shortDescription: "Total margin a customer generates over their relationship." },
  { id: "mktg-ltv-cac-ratio", moduleId: "marketing-economics", code: "A.3", name: "LTV:CAC Ratio", shortDescription: "The classic health check for acquisition efficiency." },
  { id: "mktg-cac-payback", moduleId: "marketing-economics", code: "A.4", name: "CAC Payback Period", shortDescription: "How many months to recoup acquisition spend." },
  { id: "mktg-funnel-metrics", moduleId: "marketing-economics", code: "B.1", name: "CPL, CPA & ROAS", shortDescription: "The core funnel and efficiency metrics." },
  { id: "mktg-incrementality", moduleId: "marketing-economics", code: "B.2", name: "Incrementality", shortDescription: "What a channel actually caused, versus what would've happened anyway." },
  { id: "mktg-channel-decision", moduleId: "marketing-economics", code: "C.1", name: "Channel Investment Decisions", shortDescription: "Allocating budget across marketing channels." },

  // ---------------- Module 12: Operations ----------------
  { id: "ops-bottleneck", moduleId: "operations", code: "A.1", name: "Bottlenecks & Throughput", shortDescription: "Why the slowest stage caps the whole line." },
  { id: "ops-capacity-vocab", moduleId: "operations", code: "A.2", name: "Downtime, Cycle Time, Scrap & Rework", shortDescription: "Core process-efficiency vocabulary." },
  { id: "ops-process-vocab", moduleId: "operations", code: "B.1", name: "Inventory, Productivity & Automation", shortDescription: "More core operations vocabulary." },
  { id: "ops-service-levels", moduleId: "operations", code: "B.2", name: "Service Levels", shortDescription: "The cost-vs-service tradeoff." },

  // ---------------- Module 13: M&A / Investment ----------------
  { id: "ma-value-equation", moduleId: "ma-investment", code: "A.1", name: "The M&A Value Equation", shortDescription: "Standalone value + synergies − integration costs." },
  { id: "ma-synergy-types", moduleId: "ma-investment", code: "A.2", name: "Cost vs. Revenue Synergies", shortDescription: "Which type of synergy is more reliable, and why." },
  { id: "ma-diligence-questions", moduleId: "ma-investment", code: "B.1", name: "Due Diligence Checklist", shortDescription: "What to investigate before recommending a deal." },

  // ---------------- Module 14: Exhibit Interpretation ----------------
  { id: "ex-four-step-method", moduleId: "exhibits", code: "A.1", name: "Orient, Scan, Calculate, Synthesize", shortDescription: "The four-step method for reading any exhibit." },
  { id: "ex-table-interpretation", moduleId: "exhibits", code: "A.2", name: "Table Interpretation", shortDescription: "Extracting the right numbers from a data table." },
  { id: "ex-chart-interpretation", moduleId: "exhibits", code: "A.3", name: "Chart Interpretation", shortDescription: "Reading trends, crossovers, and outliers in a chart." },
  { id: "ex-trend-identification", moduleId: "exhibits", code: "B.1", name: "Trend Identification", shortDescription: "Spotting inflection points that deserve investigation." },

  // ---------------- Module 15: Case Structuring ----------------
  { id: "st-mece", moduleId: "structuring", code: "A.1", name: "MECE", shortDescription: "Mutually Exclusive, Collectively Exhaustive." },
  { id: "st-issue-tree", moduleId: "structuring", code: "A.2", name: "Issue Trees", shortDescription: "Breaking an ambiguous problem into a structured tree." },
  { id: "st-hypothesis", moduleId: "structuring", code: "B.1", name: "Hypothesis-Driven Approach", shortDescription: "Forming and updating a testable hypothesis." },
  { id: "st-prioritization", moduleId: "structuring", code: "B.2", name: "Prioritization", shortDescription: "Deciding which branch to investigate first." },

  // ---------------- Module 16: Brainstorming ----------------
  { id: "bs-category-first", moduleId: "brainstorming", code: "A.1", name: "Category-First Brainstorming", shortDescription: "Buckets first, ideas second, prioritize third." },
  { id: "bs-strong-weak-ideas", moduleId: "brainstorming", code: "A.2", name: "Strong vs. Weak Ideas", shortDescription: "What separates a specific, plausible idea from a vague one." },
  { id: "bs-airline-profit", moduleId: "brainstorming", code: "B.1", name: "Timed Drill: Airline Profit", shortDescription: "60-second brainstorm, then compare to sample categories." },
  { id: "bs-starbucks-revenue", moduleId: "brainstorming", code: "B.2", name: "Timed Drill: Coffee Chain Revenue", shortDescription: "60-second brainstorm, then compare to sample categories." },
  { id: "bs-hospital-wait-time", moduleId: "brainstorming", code: "B.3", name: "Timed Drill: Hospital Wait Times", shortDescription: "60-second brainstorm, then compare to sample categories." },
  { id: "bs-bank-younger-customers", moduleId: "brainstorming", code: "B.4", name: "Timed Drill: Bank's Younger Customers", shortDescription: "60-second brainstorm, then compare to sample categories." },

  // ---------------- Module 17: Synthesis ----------------
  { id: "syn-so-what", moduleId: "synthesis", code: "A.1", name: "The 'So What'", shortDescription: "Turning a number into a business implication." },
  { id: "syn-observation-implication", moduleId: "synthesis", code: "A.2", name: "Observation → Implication", shortDescription: "Connecting a data pattern to what it means." },
  { id: "syn-updated-hypothesis", moduleId: "synthesis", code: "B.1", name: "Updating Your Hypothesis", shortDescription: "Following the evidence, not your first idea." },

  // ---------------- Module 18: Final Recommendations ----------------
  { id: "rec-answer-first", moduleId: "recommendations", code: "A.1", name: "Answer-First Structure", shortDescription: "Recommendation, support, risk, next step." },
  { id: "rec-improve-weak", moduleId: "recommendations", code: "A.2", name: "Strengthening a Weak Recommendation", shortDescription: "From vague and hedging to specific and confident." },
  { id: "rec-select-best", moduleId: "recommendations", code: "B.1", name: "Selecting the Strongest Recommendation", shortDescription: "Evaluating recommendation options for rigor." },

  // ---------------- Module 19: Industry Intuition ----------------
  { id: "ind-retail", moduleId: "industry-intuition", code: "A.1", name: "Retail", shortDescription: "Traffic, conversion, basket size, and comp sales." },
  { id: "ind-restaurants", moduleId: "industry-intuition", code: "A.2", name: "Restaurants", shortDescription: "Covers, check size, table turns, and prime cost." },
  { id: "ind-airlines", moduleId: "industry-intuition", code: "A.3", name: "Airlines", shortDescription: "Load factor, fuel, crew, and airport fees." },
  { id: "ind-saas", moduleId: "industry-intuition", code: "A.4", name: "SaaS / Software", shortDescription: "MRR/ARR, churn, net revenue retention." },
  { id: "ind-healthcare", moduleId: "industry-intuition", code: "A.5", name: "Healthcare", shortDescription: "Payer mix, reimbursement, and bed occupancy." },
  { id: "ind-manufacturing", moduleId: "industry-intuition", code: "A.6", name: "Manufacturing", shortDescription: "Capacity utilization and fixed-cost absorption." },
  { id: "ind-banking", moduleId: "industry-intuition", code: "A.7", name: "Banking / Financial Services", shortDescription: "Net interest margin and loan default rates." },
  { id: "ind-ecommerce", moduleId: "industry-intuition", code: "A.8", name: "E-commerce & Marketplaces", shortDescription: "Traffic, conversion, AOV, and take rate." },
  { id: "ind-cpg", moduleId: "industry-intuition", code: "A.9", name: "Consumer Packaged Goods (CPG)", shortDescription: "Distribution, shelf space, and retailer relationships." },
  { id: "ind-private-equity", moduleId: "industry-intuition", code: "A.10", name: "Private Equity", shortDescription: "Acquire, improve, exit - and quality of earnings." },

  // ---------------- Module 20: Behavioral Interviews ----------------
  { id: "beh-star-method", moduleId: "behavioral", code: "A.1", name: "The STAR+ Method", shortDescription: "Situation, Task, Action, Result, Reflection." },
  { id: "beh-tell-me-about-yourself", moduleId: "behavioral", code: "B.1", name: "Tell Me About Yourself", shortDescription: "Present, past, future." },
  { id: "beh-why-consulting", moduleId: "behavioral", code: "B.2", name: "Why Consulting?", shortDescription: "A specific, personal answer." },
  { id: "beh-why-firm", moduleId: "behavioral", code: "B.3", name: "Why This Firm?", shortDescription: "Research-backed, not generic." },
  { id: "beh-leadership", moduleId: "behavioral", code: "B.4", name: "Leadership", shortDescription: "A story where your actions drove the outcome." },
  { id: "beh-conflict", moduleId: "behavioral", code: "B.5", name: "Conflict", shortDescription: "Resolving disagreement professionally." },
  { id: "beh-failure", moduleId: "behavioral", code: "B.6", name: "Failure", shortDescription: "A real failure, owned honestly." },
  { id: "beh-initiative", moduleId: "behavioral", code: "B.7", name: "Initiative", shortDescription: "Acting without being asked." },
  { id: "beh-teamwork", moduleId: "behavioral", code: "B.8", name: "Teamwork", shortDescription: "Your specific contribution to a team outcome." },
  { id: "beh-influence", moduleId: "behavioral", code: "B.9", name: "Influence", shortDescription: "Persuading someone to change their mind." },
  { id: "beh-feedback", moduleId: "behavioral", code: "B.10", name: "Feedback", shortDescription: "Receiving and acting on difficult feedback." },
  { id: "beh-strengths", moduleId: "behavioral", code: "B.11", name: "Strengths", shortDescription: "A relevant strength, backed by an example." },
  { id: "beh-weaknesses", moduleId: "behavioral", code: "B.12", name: "Weaknesses", shortDescription: "A real weakness and what you're doing about it." },
];

export function getModule(moduleId: string): Module | undefined {
  return MODULES.find((m) => m.id === moduleId);
}

export function getSkill(skillId: string): Skill | undefined {
  return SKILLS.find((s) => s.id === skillId);
}

export function getSkillsForModule(moduleId: string): Skill[] {
  return SKILLS.filter((s) => s.moduleId === moduleId);
}
