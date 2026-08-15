import type { Question } from "@/lib/types";
import { mc, selectAll } from "./helpers";

export const indRetail: Question[] = [
  mc("ind-retail", 1, "What is a primary revenue driver for a retail business?", [
    "Sales per square foot (traffic × conversion × basket size, normalized by store size)",
    "Number of executives employed",
    "Total office square footage",
    "Number of press releases issued",
  ], 0, {
    explanation: "Retail revenue is fundamentally about traffic, conversion, and basket size, often normalized per square foot to compare stores of different sizes.",
  }),
  selectAll("ind-retail", 2, "Which are major cost categories for a retailer?", [
    "Cost of goods sold (merchandise)",
    "Store rent/lease costs",
    "Labor (store staff)",
    "R&D for pharmaceutical drug trials",
    "Inventory shrinkage/spoilage",
  ], [0, 1, 2, 4], {
    explanation: "COGS, rent, labor, and shrinkage are core retail cost categories. Pharma R&D is irrelevant to a typical retailer.",
  }),
  mc("ind-retail", 2, "Which KPI is most distinctive to retail (vs. other industries)?", [
    "Same-store sales growth (comp sales)",
    "Monthly recurring revenue (MRR)",
    "Loan default rate",
    "Bed occupancy rate",
  ], 0, {
    explanation: "Same-store sales (comp sales) isolates organic growth from growth due to opening new stores - a hallmark retail metric.",
  }),
];

export const indRestaurants: Question[] = [
  mc("ind-restaurants", 1, "What is a key revenue driver for a restaurant?", [
    "Covers (customers served) × average check size, limited by seat capacity and table turns",
    "Number of parking spots",
    "Size of the kitchen only",
    "Number of menu items, regardless of what sells",
  ], 0, {
    explanation: "Restaurant revenue centers on covers (customer visits), average check size, and how many times tables can 'turn' during service.",
  }),
  mc("ind-restaurants", 2, "Which cost is typically among the LARGEST for a full-service restaurant?", [
    "Food cost (COGS) and labor, often together representing 55-65%+ of revenue",
    "Office supplies",
    "Executive travel",
    "Patent licensing fees",
  ], 0, {
    explanation: "Food cost and labor ('prime cost') dominate restaurant P&Ls - managing this combined ratio is central to restaurant profitability.",
  }),
];

export const indAirlines: Question[] = [
  mc("ind-airlines", 1, "What does 'load factor' measure for an airline?", [
    "The percentage of available seats that are actually filled with paying passengers",
    "The weight of cargo carried",
    "The number of airports served",
    "Fuel efficiency per mile",
  ], 0, {
    explanation: "Load factor = seats filled / seats available - a core airline revenue-efficiency KPI.",
  }),
  selectAll("ind-airlines", 2, "Which are major cost drivers for an airline?", [
    "Fuel",
    "Crew labor",
    "Airport/landing fees",
    "Aircraft ownership/leasing",
    "Retail store rent",
  ], [0, 1, 2, 3], {
    explanation: "Fuel, labor, airport fees, and aircraft costs are the dominant airline cost categories. Retail store rent doesn't apply.",
  }),
];

export const indSaas: Question[] = [
  mc("ind-saas", 1, "What does MRR/ARR stand for and measure in a SaaS business?", [
    "Monthly/Annual Recurring Revenue - predictable subscription revenue",
    "Marginal Revenue Rate - a measure of one-time sales only",
    "Maximum Retail Rate - a pricing ceiling",
    "Market Reach Ratio - a measure of ad spend",
  ], 0, {
    explanation: "MRR/ARR captures predictable, recurring subscription revenue - the central metric for SaaS businesses.",
  }),
  selectAll("ind-saas", 2, "Which KPIs are especially important for evaluating a SaaS business?", [
    "Net revenue retention",
    "Churn rate",
    "CAC payback period",
    "Same-store sales",
    "LTV:CAC ratio",
  ], [0, 1, 2, 4], {
    explanation: "Net revenue retention, churn, CAC payback, and LTV:CAC are all core SaaS health metrics. 'Same-store sales' is a retail-specific concept.",
  }),
];

export const indHealthcare: Question[] = [
  mc("ind-healthcare", 2, "What is 'payer mix' in a healthcare context?", [
    "The proportion of revenue from different types of payers (private insurance, government programs, self-pay)",
    "The mix of medicines prescribed",
    "The ratio of doctors to nurses",
    "The number of hospital beds",
  ], 0, {
    explanation: "Payer mix matters because different payers reimburse at very different rates for the same service, directly affecting margins.",
  }),
  mc("ind-healthcare", 2, "Why is 'bed occupancy rate' an important hospital KPI?", [
    "It reflects how efficiently a hospital is using its fixed capacity (like utilization in any capacity-constrained business)",
    "It measures patient satisfaction directly",
    "It has no relationship to hospital economics",
    "It only matters for outpatient clinics",
  ], 0, {
    explanation: "Bed occupancy is a capacity-utilization metric - hospitals have high fixed costs, so filling beds efficiently matters greatly for profitability.",
  }),
];

export const indManufacturing: Question[] = [
  mc("ind-manufacturing", 1, "What is 'capacity utilization' in manufacturing?", [
    "Actual output as a percentage of maximum possible output",
    "The number of factories owned",
    "Total revenue divided by employees",
    "The cost of raw materials only",
  ], 0, {
    explanation: "Capacity utilization measures how much of a plant's maximum output is actually being used - directly tied to per-unit fixed cost absorption.",
  }),
  mc("ind-manufacturing", 2, "Why does low capacity utilization hurt profitability in manufacturing?", [
    "Fixed costs (equipment, facility) get spread over fewer units, raising cost per unit",
    "It has no effect on cost per unit",
    "It only affects revenue, not cost",
    "It always improves quality",
  ], 0, {
    explanation: "Under-utilized capacity means high fixed costs are absorbed by fewer units produced, raising average cost per unit.",
  }),
];

export const indBanking: Question[] = [
  mc("ind-banking", 1, "What is 'net interest margin' (NIM) for a bank?", [
    "The difference between interest earned on loans/investments and interest paid on deposits, relative to earning assets",
    "The total number of branches",
    "The bank's marketing budget",
    "The number of accounts opened per year",
  ], 0, {
    explanation: "NIM captures the core spread-based profitability of traditional banking: what the bank earns on assets minus what it pays on liabilities.",
  }),
  mc("ind-banking", 2, "What does 'loan default rate' measure, and why does it matter?", [
    "The percentage of loans that borrowers fail to repay - it's a key risk/cost driver for lenders",
    "The interest rate charged on all loans",
    "The number of new loans issued",
    "The bank's stock price",
  ], 0, {
    explanation: "Default rate directly drives credit losses, a major cost line for any lender.",
  }),
];

export const indEcommerce: Question[] = [
  mc("ind-ecommerce", 1, "Which formula best captures e-commerce revenue?", [
    "Website Traffic × Conversion Rate × Average Order Value",
    "Number of warehouses × square footage",
    "Total employees × average salary",
    "Number of SKUs listed",
  ], 0, {
    explanation: "E-commerce revenue is a funnel: traffic, conversion, and average order value are the core levers.",
  }),
  mc("ind-ecommerce", 2, "What distinguishes a 'marketplace' model from a traditional e-commerce retailer?", [
    "A marketplace connects third-party sellers with buyers and typically earns a take rate/commission, without holding its own inventory",
    "A marketplace only sells its own branded products",
    "A marketplace has no website",
    "There is no meaningful difference",
  ], 0, {
    explanation: "Marketplaces (like a platform connecting sellers and buyers) monetize via commission/take rate rather than buying and reselling inventory themselves.",
  }),
];

export const indCpg: Question[] = [
  mc("ind-cpg", 1, "In consumer packaged goods (CPG), what does 'distribution' typically refer to?", [
    "How widely available the product is across retail stores/channels (often measured as % of stores carrying it)",
    "The company's dividend payments",
    "The size of the marketing department",
    "The number of factories",
  ], 0, {
    explanation: "Distribution (shelf presence, ACV - all-commodity volume - distribution) is a core CPG growth lever alongside price and volume.",
  }),
  mc("ind-cpg", 2, "Why do CPG companies care intensely about retailer relationships (e.g., with large grocery chains)?", [
    "Retailers control shelf space and can heavily influence a CPG product's sales volume and visibility",
    "Retailers have no influence on CPG sales",
    "CPG companies never sell through retailers",
    "Retailer relationships only matter for pricing, not volume",
  ], 0, {
    explanation: "Since most CPG products are sold through retail intermediaries, shelf space, placement, and promotional support from retailers heavily influence sales.",
  }),
];

export const indPrivateEquity: Question[] = [
  mc("ind-private-equity", 2, "What is the typical goal of a private equity firm acquiring a company?", [
    "Improve the company's operations/financials over a multi-year hold period, then sell it (or exit) at a higher valuation",
    "Hold the company forever with no exit plan",
    "Immediately shut the company down",
    "Donate the company to charity",
  ], 0, {
    explanation: "PE firms typically acquire, improve (operationally and financially), and exit within a defined hold period (often 3-7 years) to realize returns.",
  }),
  mc("ind-private-equity", 3, "In a PE due-diligence case, why would you care about a target's 'quality of earnings'?", [
    "To verify reported profit is sustainable and not inflated by one-time items or accounting choices",
    "It only matters for tax purposes",
    "Quality of earnings has no relevance to a PE deal",
    "It measures the CEO's personal integrity",
  ], 0, {
    explanation: "Quality of earnings (QoE) analysis checks whether reported EBITDA reflects a sustainable, ongoing level of profitability - crucial since the purchase price is often based on a multiple of EBITDA.",
  }),
];
