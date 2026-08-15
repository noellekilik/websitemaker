import type { Question } from "@/lib/types";
import { mc, selectAll, open } from "./helpers";
import { buildQuestion } from "../generators/helpers";

export const segDimensions: Question[] = [
  selectAll("seg-dimensions", 2, "A consumer electronics company wants to segment its customers. Which of the following are valid segmentation dimensions?", [
    "Age",
    "Income",
    "Geography",
    "The company's own stock price",
    "Usage frequency",
    "Price sensitivity",
  ], [0, 1, 2, 4, 5], {
    explanation: "Age, income, geography, usage frequency, and price sensitivity all describe meaningful differences between customers. Stock price is a fact about the company, not a way to group customers.",
    whyItMatters: "Knowing the menu of segmentation dimensions lets you quickly propose a relevant cut when a case asks 'how would you segment this market?'",
  }),
  mc("seg-dimensions", 1, "Segmenting customers into 'business' and 'individual' buyers is an example of segmenting by:", [
    "Customer type (B2B vs. B2C)",
    "Geography",
    "Price sensitivity",
    "Product mix",
  ], 0, {
    explanation: "Splitting buyers by whether they're businesses or individual consumers is a customer-type (B2B vs B2C) segmentation.",
  }),
  mc("seg-dimensions", 2, "A hospital wants to segment patients by whether they're there for a routine checkup vs. an emergency. This is segmenting by:", [
    "Use case / need",
    "Income",
    "Channel",
    "Payer mix",
  ], 0, {
    explanation: "Grouping by the reason someone is using the product/service is a use-case (or 'jobs to be done') segmentation.",
  }),
  mc("seg-dimensions", 3, "A B2B software company wants to prioritize which customer segment to target first for a new product. Which dimension is MOST useful to segment by initially?", [
    "Profitability and willingness to pay, since that determines where the new product creates the most value",
    "Alphabetical order of company name",
    "The customer's founding year",
    "The color of the company's logo",
  ], 0, {
    explanation: "For prioritization decisions, segmenting by value-related dimensions (profitability, willingness to pay, need intensity) is far more actionable than arbitrary attributes.",
  }),
];

export const segB2bVsB2c: Question[] = [
  mc("seg-b2b-vs-b2c", 2, "Which is a typical characteristic of B2B (business-to-business) sales compared to B2C?", [
    "Fewer, larger transactions with longer sales cycles",
    "Millions of small, instant transactions",
    "Purchases are always driven by emotion, not ROI",
    "No need to consider the buying company's own customers",
  ], 0, {
    explanation: "B2B sales tend to involve fewer customers, larger deal sizes, longer sales cycles, and multiple decision-makers, compared to high-volume B2C transactions.",
  }),
  mc("seg-b2b-vs-b2c", 3, "A company sells directly to consumers online AND sells in bulk to retailers who resell the product. What would you call the retailer channel?", [
    "A B2B channel, even though the end product is a consumer good",
    "Still a pure B2C channel",
    "Not a valid business model",
    "A charity/non-profit channel",
  ], 0, {
    explanation: "Selling to retailers (other businesses) who then resell to consumers is a B2B relationship, even if the final product is consumer-facing.",
  }),
];

export const segMix: Question[] = [
  buildQuestion({
    skillId: "seg-mix-effects",
    difficulty: 3,
    type: "numeric",
    context: "A store sold 100 units of a $10 item and 100 units of a $30 item last month (average price = $20). This month it sold 150 units of the $10 item and 50 units of the $30 item - same total units (200), same individual prices.",
    prompt: "What is the new average price per unit this month?",
    correctValue: 15,
    tolerance: 0.5,
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: "New revenue = (150 × $10) + (50 × $30) = $1,500 + $1,500 = $3,000" },
      { label: "Step 2", detail: "New average price = $3,000 / 200 units = $15" },
      { label: "Insight", detail: "Average price fell from $20 to $15 even though NEITHER individual price changed - the MIX shifted toward the cheaper item." },
    ],
    whyItMatters: "Mix shifts are one of the most common 'hidden' explanations for a changing average - always ask whether the underlying components changed, or just the mix.",
    commonTrap: "Assuming an average price drop means prices were cut, without checking whether the sales mix shifted toward cheaper items instead.",
    mentalShortcut: "When an average changes but individual components look unchanged, suspect a mix shift.",
    hints: ["Neither individual price changed - so what else could explain a different average?", "Recompute total revenue divided by total units for the new mix.", "(150×$10 + 50×$30) / 200"],
    mistakeType: "interpretation",
  }),
  mc("seg-mix-effects", 3, "A restaurant chain's average check size fell 8% even though no menu prices changed. What is the MOST likely explanation?", [
    "The mix of items ordered shifted toward lower-priced items",
    "The restaurant's rent increased",
    "This is mathematically impossible",
    "Customer traffic increased",
  ], 0, {
    explanation: "If no individual price changed but the average fell, a shift in the mix of what's being purchased is the most direct explanation.",
    commonTrap: "Looking for a pricing explanation when the real driver is a change in customer mix or product mix.",
  }),
  mc("seg-mix-effects", 2, "What is 'channel mix'?", [
    "The proportion of sales coming through each distribution channel (e.g. online vs. in-store vs. wholesale)",
    "The number of employees per channel",
    "A synonym for product mix",
    "The order in which channels were launched",
  ], 0, {
    explanation: "Channel mix describes what share of total sales flows through each distribution channel.",
  }),
];

export const segCustomerProductMix: Question[] = [
  open("seg-customer-product-mix", 4, "A hospital's 'payer mix' shifted from 60% private insurance / 40% government insurance to 45% private / 55% government, with no change in patient volume or treatment costs. Explain why this matters to the hospital's profitability.", {
    sampleAnswer: "Private insurers typically reimburse hospitals at higher rates than government programs, so even with the same number of patients and same costs, a shift toward more government-insured patients (lower reimbursement) will compress margins and could turn a profitable hospital unprofitable - this is a mix effect on the revenue side, not a volume or cost problem.",
    keywords: ["reimbursement", "mix", "margin", "payer", "private", "government"],
    explanation: "Payer mix is a revenue-mix effect: even flat volumes and costs can mean falling profit if the mix shifts toward lower-reimbursement payers.",
    whyItMatters: "Healthcare cases frequently hinge on payer mix - it's a direct real-world application of the mix-effect concept.",
    hints: ["Consider that different payers reimburse at different rates for the exact same service.", "Think about what happens to average revenue per patient if the mix shifts toward lower-paying payers."],
    mistakeType: "interpretation",
  }),
];
