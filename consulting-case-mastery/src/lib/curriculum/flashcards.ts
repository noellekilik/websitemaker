import type { Flashcard } from "@/lib/types";
import { CASE_ASSUMPTIONS } from "./generators/marketSizing";

let n = 0;
function card(category: Flashcard["category"], front: string, back: string): Flashcard {
  n += 1;
  return { id: `fc_${n}`, category, front, back };
}

export const FLASHCARDS: Flashcard[] = [
  // ---------------- Formulas ----------------
  card("formulas", "Profit", "Revenue − Cost"),
  card("formulas", "Revenue", "Price × Volume"),
  card("formulas", "Market Share", "Company Sales / Market Sales"),
  card("formulas", "Margin", "Profit / Revenue"),
  card("formulas", "Growth Rate", "(New − Old) / Old"),
  card("formulas", "Contribution per Unit", "Price − Variable Cost"),
  card("formulas", "Contribution Margin %", "Contribution per Unit / Price"),
  card("formulas", "Break-even Units", "Fixed Cost / Contribution per Unit"),
  card("formulas", "Utilization", "Actual Output / Capacity"),
  card("formulas", "Payback Period", "Initial Investment / Annual Benefit"),
  card("formulas", "Retention", "1 − Churn"),
  card("formulas", "Yield", "Good Output / Input"),
  card("formulas", "Weighted Average", "(Σ weight × value) / Σ weight"),
  card("formulas", "Pricing Profit Equation", "(Price − Variable Cost) × Volume − Fixed Cost"),
  card("formulas", "CAC", "Total Acquisition Spend / New Customers Acquired"),
  card("formulas", "LTV (margin-based)", "Annual Margin per Customer × Average Years Retained"),
  card("formulas", "LTV:CAC Ratio", "LTV / CAC (≈3:1 or higher is generally healthy)"),
  card("formulas", "CAC Payback", "CAC / Monthly Margin per Customer"),
  card("formulas", "M&A Value", "Standalone Value + Synergies − Integration Costs (− Risk)"),
  card("formulas", "Gross Profit", "Revenue − COGS"),
  card("formulas", "Operating Profit", "Gross Profit − Operating Expenses (SG&A)"),
  card("formulas", "Traffic-Based Revenue", "Traffic × Conversion Rate × Average Basket Size"),
  card("formulas", "Plant Throughput", "MIN(capacity of each production stage) — the bottleneck"),
  card("formulas", "Percentage Points vs. % Change", "Points = New% − Old% (simple subtraction). % Change = Points / Old%"),

  // ---------------- Case types ----------------
  card("case-types", "Profitability Case", "Diagnose why profit changed by breaking Revenue (price/volume/mix) and Cost (fixed/variable) into their drivers, THEN recommend."),
  card("case-types", "Market Sizing Case", "Estimate the size of a market using top-down or bottom-up chains, with clearly labeled rounded assumptions."),
  card("case-types", "Growth Strategy Case", "Identify how a company should grow: existing customers/products/markets vs. new ones (Ansoff Matrix)."),
  card("case-types", "Market Entry Case", "Evaluate whether/how to enter a new market using the 4 questions: attractive? can we win? economics work? can we execute?"),
  card("case-types", "Pricing Case", "Determine optimal price using cost floor, value ceiling, competitive reference, and the pricing profit equation."),
  card("case-types", "Operations Case", "Diagnose capacity, bottleneck, yield, or efficiency issues in a production or service process."),
  card("case-types", "M&A Case", "Evaluate whether an acquisition creates value: standalone value + synergies − integration costs vs. purchase price."),

  // ---------------- Definitions ----------------
  card("definitions", "COGS", "Cost of Goods Sold - the direct costs of producing what was sold (materials, direct labor)."),
  card("definitions", "SG&A", "Selling, General & Administrative expenses - indirect costs like marketing, admin, and office overhead."),
  card("definitions", "EBITDA", "Earnings Before Interest, Taxes, Depreciation & Amortization - approximates core operating cash profitability."),
  card("definitions", "Fixed Cost", "A cost that doesn't change with production/sales volume (e.g., rent)."),
  card("definitions", "Variable Cost", "A cost that scales directly with production/sales volume (e.g., raw materials)."),
  card("definitions", "MECE", "Mutually Exclusive, Collectively Exhaustive - a structure with no overlap and full coverage."),
  card("definitions", "Bottleneck", "The slowest stage in a process, which caps the throughput of the entire system."),
  card("definitions", "Elasticity", "How sensitive demand (volume) is to a change in price."),
  card("definitions", "Cannibalization", "When a new offering steals sales from the company's own existing offering rather than creating net-new demand."),
  card("definitions", "Incrementality", "How much of an outcome was truly CAUSED by an activity, vs. what would've happened anyway."),
  card("definitions", "Synergy (cost)", "Savings from eliminating duplicate costs when combining two companies."),
  card("definitions", "Synergy (revenue)", "Incremental revenue from combining two companies' customers/products (e.g., cross-selling)."),
  card("definitions", "Quality of Earnings", "Diligence check on whether reported profit is sustainable, not inflated by one-time items."),
  card("definitions", "Same-Store Sales", "Revenue growth at locations open in both compared periods, excluding new openings."),
  card("definitions", "Net Revenue Retention", "Revenue retained (and expanded) from existing customers over a period, a key SaaS health metric."),

  // ---------------- Growth levers ----------------
  card("growth-levers", "Growth lever: Customers", "Increase the number of customers (acquisition)."),
  card("growth-levers", "Growth lever: Frequency", "Increase how often existing customers purchase."),
  card("growth-levers", "Growth lever: Basket size", "Increase units or value per purchase (upsell/cross-sell)."),
  card("growth-levers", "Growth lever: Price", "Increase price per unit, where elasticity allows."),
  card("growth-levers", "Growth lever: Retention", "Reduce churn to keep more of the customers you already have."),
  card("growth-levers", "Growth lever: New segments", "Enter new customer segments not currently served."),
  card("growth-levers", "Growth lever: New geographies", "Expand into new regions or countries."),
  card("growth-levers", "Growth lever: New channels", "Add new distribution channels (e.g., online, wholesale, direct)."),
  card("growth-levers", "Ansoff: Market Penetration", "Current products, current markets - sell more of what you have to who you serve."),
  card("growth-levers", "Ansoff: Product Development", "New products, current markets."),
  card("growth-levers", "Ansoff: Market Development", "Current products, new markets."),
  card("growth-levers", "Ansoff: Diversification", "New products, new markets - the highest-risk quadrant."),

  // ---------------- Pricing ----------------
  card("pricing", "Cost-based pricing", "Set price as a markup over the cost to produce."),
  card("pricing", "Competitor-based pricing", "Set price relative to what competitors charge."),
  card("pricing", "Value-based pricing", "Set price based on the customer's perceived value, independent of cost."),
  card("pricing", "Price floor", "The minimum defensible price - typically at or above variable cost."),
  card("pricing", "Value ceiling", "The maximum price a customer would rationally pay, based on perceived value."),
  card("pricing", "Elastic demand", "Volume is highly sensitive to price changes (many substitutes available)."),
  card("pricing", "Inelastic demand", "Volume is not very sensitive to price changes (few/no substitutes)."),
  card("pricing", "Segment pricing", "Charging different prices to different groups based on differing willingness to pay."),

  // ---------------- Operations ----------------
  card("operations", "Throughput", "The rate at which a system produces completed output."),
  card("operations", "Utilization", "Actual output as a percentage of maximum capacity."),
  card("operations", "Yield", "Good (non-defective) output as a percentage of total input."),
  card("operations", "Cycle time", "Time to complete one full unit of production."),
  card("operations", "Downtime", "Time when equipment/process isn't running (maintenance, breakdowns)."),
  card("operations", "Scrap", "Defective output that is discarded - a total loss."),
  card("operations", "Rework", "Defective output that is fixed and made sellable, at extra cost/time."),
  card("operations", "Service level", "The percentage of demand met on time/in full - trades off against cost."),

  // ---------------- Market sizing assumptions ----------------
  ...CASE_ASSUMPTIONS.map((a) => card("market-sizing-assumptions", a.label, `${a.value} (rounded case assumption - use the case's own number if one is given)`)),
  card("market-sizing-assumptions", "Bottom-up chain", "Population → Relevant population → Users → Frequency → Units per use → Annual units → × Price"),
  card("market-sizing-assumptions", "Top-down chain", "Total market → × Addressable % → × Target share % = target revenue"),
  card("market-sizing-assumptions", "Triangulation", "Cross-check top-down and bottom-up estimates; present a range with a reconciled midpoint."),

  // ---------------- Industry drivers ----------------
  card("industry-drivers", "Retail", "Traffic × Conversion × Basket Size; key KPI: same-store sales."),
  card("industry-drivers", "Restaurants", "Covers × average check, limited by seats and table turns; watch 'prime cost' (food + labor)."),
  card("industry-drivers", "Airlines", "Load factor (seats filled/available); major costs: fuel, crew, airport fees, aircraft."),
  card("industry-drivers", "SaaS", "MRR/ARR, churn, net revenue retention, CAC payback, LTV:CAC."),
  card("industry-drivers", "Healthcare", "Payer mix (reimbursement rates differ by payer), bed/capacity occupancy."),
  card("industry-drivers", "Manufacturing", "Capacity utilization drives per-unit fixed cost absorption; watch the bottleneck stage."),
  card("industry-drivers", "Banking", "Net interest margin (spread between loan and deposit rates); loan default/credit risk."),
  card("industry-drivers", "E-commerce", "Traffic × Conversion × AOV; marketplaces earn a take rate instead of holding inventory."),
  card("industry-drivers", "CPG", "Distribution/shelf presence and retailer relationships heavily influence sales."),
  card("industry-drivers", "Private Equity", "Acquire → improve operations/financials → exit within a multi-year hold period; watch quality of earnings."),

  // ---------------- Segmentation ----------------
  card("segmentation", "Customer segmentation dimensions", "Age, income, geography, behavior, needs, price sensitivity, B2B vs. B2C, and more."),
  card("segmentation", "Mix effect", "An average can change even when no individual component changed, if the underlying MIX shifted."),
  card("segmentation", "Payer mix", "The proportion of revenue from different payer types (e.g., private vs. government insurance in healthcare)."),
  card("segmentation", "Channel mix", "The proportion of sales flowing through each distribution channel."),
  card("segmentation", "Share of wallet", "The percentage of a customer's total category spending captured by your company."),
];

export function getFlashcardsByCategory(category: Flashcard["category"]): Flashcard[] {
  return FLASHCARDS.filter((f) => f.category === category);
}
