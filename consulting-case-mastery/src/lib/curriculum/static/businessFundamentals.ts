import type { Question } from "@/lib/types";
import { mc, matching, selectAll } from "./helpers";

export const bfRevenueCostProfit: Question[] = [
  mc("bf-revenue-cost-profit", 1, "What is revenue?", [
    "The total money a business brings in from selling goods or services, before any costs are subtracted",
    "The money left over after all expenses are paid",
    "The cost of goods sold",
    "The value of a company's assets",
  ], 0, {
    explanation: "Revenue (sometimes called 'sales' or 'the top line') is everything a business collects from customers, before subtracting any costs.",
    whyItMatters: "Revenue is the starting point of every income statement and almost every profitability case.",
    hints: ["Think about the very top line of an income statement.", "It's collected BEFORE any costs are removed."],
  }),
  mc("bf-revenue-cost-profit", 1, "What is profit?", [
    "Revenue minus all costs",
    "Revenue plus all costs",
    "The same thing as revenue",
    "Total assets minus total liabilities",
  ], 0, {
    explanation: "Profit = Revenue − Cost. It's what's left over after the business pays for everything required to generate that revenue.",
    whyItMatters: "Profit = Revenue − Cost is the foundation of every profitability case.",
  }),
  mc("bf-revenue-cost-profit", 2, "A company has $12M in revenue and $9M in total costs. What best describes its position?", [
    "$3M in profit - the business is profitable",
    "$21M in profit",
    "$9M in profit",
    "The business is operating at a loss",
  ], 0, {
    explanation: "Profit = Revenue − Cost = $12M − $9M = $3M, so the business is profitable.",
  }),
  mc("bf-revenue-cost-profit", 3, "A business has positive revenue but negative profit. Which statement is true?", [
    "Its costs exceed its revenue",
    "This is impossible",
    "Its revenue exceeds its costs",
    "It has no costs at all",
  ], 0, {
    explanation: "Negative profit (a loss) means costs were higher than revenue for the period - revenue existing doesn't guarantee profit.",
    commonTrap: "Assuming any revenue at all means the business must be profitable.",
  }),
];

export const bfMarginTypes: Question[] = [
  mc("bf-margin-types", 1, "What is gross profit?", [
    "Revenue minus COGS (cost of goods sold)",
    "Revenue minus all operating expenses",
    "Revenue minus taxes",
    "Total revenue with no deductions",
  ], 0, {
    explanation: "Gross profit = Revenue − COGS. It reflects profitability before overhead, marketing, and admin costs are considered.",
  }),
  mc("bf-margin-types", 2, "What is operating profit (operating income)?", [
    "Gross profit minus operating expenses (like SG&A)",
    "Revenue minus COGS only",
    "Net profit plus taxes and interest",
    "The same thing as gross profit",
  ], 0, {
    explanation: "Operating profit = Gross Profit − Operating Expenses (SG&A, R&D, etc.) - it reflects profit from core operations before interest and taxes.",
  }),
  mc("bf-margin-types", 3, "A retailer has $100M revenue, $60M COGS, and $25M in operating expenses (SG&A). What is operating profit?", [
    "$15M",
    "$40M",
    "$75M",
    "$25M",
  ], 0, {
    explanation: "Gross profit = $100M − $60M = $40M. Operating profit = $40M − $25M (SG&A) = $15M.",
    commonTrap: "Stopping at gross profit ($40M) instead of also subtracting operating expenses.",
  }),
  mc("bf-margin-types", 3, "Which margin is typically HIGHEST for a given company?", [
    "Gross margin",
    "Operating margin",
    "Net margin",
    "They are always identical",
  ], 0, {
    explanation: "Each layer of costs (operating expenses, interest, taxes) subtracts further from gross profit, so gross margin is usually the largest of the three.",
  }),
];

export const bfCogsOpexSga: Question[] = [
  mc("bf-cogs-opex-sga", 1, "What does COGS stand for, and what does it represent?", [
    "Cost of Goods Sold - the direct costs of producing what was sold (materials, direct labor)",
    "Cost of General Services - all corporate overhead",
    "Corporate Operating Growth Spending",
    "Cost of Gross Sales - a synonym for revenue",
  ], 0, {
    explanation: "COGS captures the direct costs tied to producing the goods or services that were actually sold - raw materials, direct labor, manufacturing overhead.",
  }),
  mc("bf-cogs-opex-sga", 1, "What does SG&A typically include?", [
    "Selling, General & Administrative expenses - marketing, admin salaries, rent for offices, etc.",
    "Only the cost of raw materials",
    "Only sales commissions",
    "Interest paid on debt",
  ], 0, {
    explanation: "SG&A covers indirect costs of running the business that aren't tied directly to producing the product: marketing, admin staff, office costs, etc.",
  }),
  mc("bf-cogs-opex-sga", 2, "A coffee shop's cost of beans, milk, and barista wages during brewing would be classified as:", [
    "COGS",
    "SG&A",
    "Interest expense",
    "Revenue",
  ], 0, {
    explanation: "These are direct costs of producing the product sold (a cup of coffee), so they fall under COGS.",
    commonTrap: "Classifying direct production labor as SG&A - it belongs in COGS because it's tied directly to producing the good sold.",
  }),
  mc("bf-cogs-opex-sga", 2, "A company's corporate marketing budget and HR department salaries would be classified as:", [
    "SG&A (OpEx)",
    "COGS",
    "Direct materials",
    "Revenue",
  ], 0, {
    explanation: "Marketing and HR support the business broadly rather than producing a specific unit sold, so they're OpEx / SG&A, not COGS.",
  }),
];

export const bfEbitda: Question[] = [
  mc("bf-ebitda", 2, "What does EBITDA conceptually represent?", [
    "Operating profitability before the effects of financing decisions, taxes, and non-cash depreciation/amortization",
    "Net profit after all expenses including taxes",
    "Revenue minus COGS only",
    "Total cash on the balance sheet",
  ], 0, {
    explanation: "EBITDA (Earnings Before Interest, Taxes, Depreciation & Amortization) approximates core operating cash profitability, stripped of financing and accounting choices.",
    whyItMatters: "EBITDA is commonly used to compare profitability across companies with different capital structures - especially relevant in M&A cases.",
  }),
  mc("bf-ebitda", 3, "Why might two companies with identical net profit have very different EBITDA?", [
    "They may have different levels of debt (interest expense) or different depreciation policies",
    "EBITDA and net profit are always identical",
    "EBITDA ignores revenue entirely",
    "One of them must have made an accounting error",
  ], 0, {
    explanation: "EBITDA adds back interest, taxes, depreciation, and amortization - two companies with the same net profit but different debt loads or asset bases can have very different EBITDA.",
  }),
];

export const bfCostStructure: Question[] = [
  mc("bf-cost-structure", 1, "What is a fixed cost?", [
    "A cost that stays the same regardless of production volume (e.g. rent)",
    "A cost that scales directly with each unit produced",
    "A cost that only occurs once per year",
    "A cost that is always larger than variable costs",
  ], 0, {
    explanation: "Fixed costs (rent, salaried staff, insurance) don't change with output in the short run.",
  }),
  mc("bf-cost-structure", 1, "What is a variable cost?", [
    "A cost that scales directly with production or sales volume (e.g. raw materials)",
    "A cost that never changes",
    "A cost only incurred by service businesses",
    "A synonym for fixed cost",
  ], 0, {
    explanation: "Variable costs (materials, per-unit shipping, sales commissions) rise and fall directly with volume.",
  }),
  mc("bf-cost-structure", 2, "What is a semi-variable cost?", [
    "A cost with both a fixed base component and a variable component that scales with usage",
    "A cost that is fixed for exactly six months",
    "Another name for a purely variable cost",
    "A cost that only applies to service industries",
  ], 0, {
    explanation: "Semi-variable costs (e.g. a phone plan with a base fee plus per-minute charges, or utilities with a base charge plus usage) blend fixed and variable behavior.",
  }),
  selectAll("bf-cost-structure", 3, "Which of the following are typically FIXED costs for a retail store?", [
    "Store rent",
    "Cost of goods sold per unit",
    "Store manager's salary",
    "Credit card processing fees per transaction",
    "Property insurance",
  ], [0, 2, 4], {
    explanation: "Rent, salaried management, and insurance don't change with sales volume - COGS per unit and per-transaction fees scale directly with volume, so they're variable.",
    commonTrap: "Classifying a manager's fixed salary as variable simply because it relates to running the store.",
  }),
];

export const bfBusinessModel: Question[] = [
  matching("bf-business-model", 2, "Match each business model element to its definition.", [
    { left: "Value proposition", right: "The specific benefit or problem-solving reason customers choose this product" },
    { left: "Revenue model", right: "How the business converts its offering into money (subscription, one-time sale, ads, etc.)" },
    { left: "Cost structure", right: "The major categories of expense required to operate the business" },
    { left: "Operating model", right: "How the business actually delivers its product or service day to day" },
  ], {
    explanation: "These four elements together describe how a business creates, delivers, and captures value.",
    whyItMatters: "Quickly sketching a business model is a fast way to orient yourself at the start of any unfamiliar case.",
  }),
  mc("bf-business-model", 2, "A company sells software and charges customers a recurring monthly fee. This best describes which element of its business model?", [
    "Its revenue model (subscription-based)",
    "Its cost structure",
    "Its customer segment",
    "Its value proposition",
  ], 0, {
    explanation: "How money is collected (recurring monthly fee vs. one-time purchase) defines the revenue model.",
  }),
];
