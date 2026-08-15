import type { Question } from "@/lib/types";
import { mc, selectAll, ordering } from "./helpers";
import { buildQuestion } from "../generators/helpers";

export const rgLevers: Question[] = [
  selectAll("rg-levers", 2, "Which of the following are valid levers to grow REVENUE?", [
    "Increase the number of customers",
    "Increase purchase frequency",
    "Increase price",
    "Reduce office supply expenses",
    "Reduce churn",
    "Increase units per purchase (basket size)",
  ], [0, 1, 2, 4, 5], {
    explanation: "Reducing office supply expenses is a COST lever, not a revenue lever. All the others directly increase revenue.",
    whyItMatters: "Being able to rattle off the full menu of revenue levers is essential for growth and revenue-decline cases.",
  }),
  mc("rg-levers", 1, "Which formula best captures the core drivers of consumer revenue?", [
    "Traffic × Conversion Rate × Average Basket Size",
    "Traffic + Conversion Rate + Average Basket Size",
    "Traffic ÷ Conversion Rate",
    "Employees × Hours Worked",
  ], 0, {
    explanation: "Revenue = Traffic × Conversion × Basket Size is the standard decomposition for consumer/retail revenue.",
  }),
  buildQuestion({
    skillId: "rg-levers",
    difficulty: 3,
    type: "numeric",
    context: "An e-commerce site gets 200,000 visitors/month, converts 2.5% of them into buyers, and each buyer spends $60 on average.",
    prompt: "What is monthly revenue?",
    correctValue: 300000,
    tolerance: 5000,
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Revenue = Traffic × Conversion × Basket Size" },
      { label: "Step 1", detail: "Buyers = 200,000 × 2.5% = 5,000" },
      { label: "Step 2", detail: "Revenue = 5,000 × $60 = $300,000" },
    ],
    whyItMatters: "This funnel decomposition is the standard tool for diagnosing e-commerce and retail revenue problems.",
    commonTrap: "Multiplying traffic directly by basket size and forgetting to apply the conversion rate first.",
    hints: ["First find the number of buyers (traffic × conversion).", "Then multiply by average basket size."],
    mistakeType: "formula-selection",
  }),
  ordering("rg-levers", 3, "A case reveals traffic is flat, conversion rate has fallen, and basket size is flat. Rank the investigation priority (most important first) for where to focus next.", [
    "Investigate why conversion rate fell (site experience, pricing, competition)",
    "Investigate basket size drivers, even though it hasn't changed",
    "Investigate traffic sources, even though traffic hasn't changed",
  ], [0, 1, 2], {
    explanation: "When one driver has clearly moved (conversion) while the others are flat, that's where the story is - investigate the moving variable first.",
    whyItMatters: "Prioritizing your investigation toward what actually changed (rather than spreading effort evenly) is a hallmark of strong case structuring.",
  }),
];

export const rgUpsellCrossSell: Question[] = [
  mc("rg-levers-upsell", 1, "What is 'upselling'?", [
    "Persuading a customer to buy a more expensive/premium version of what they were already considering",
    "Persuading a customer to buy a completely unrelated product",
    "Lowering the price to close a sale",
    "Acquiring a brand-new customer",
  ], 0, {
    explanation: "Upselling moves a customer up to a higher-value version of the same type of product (e.g., a larger size, a premium tier).",
  }),
  mc("rg-levers-upsell", 1, "What is 'cross-selling'?", [
    "Selling an additional, complementary product to an existing customer",
    "Selling the same product to a new customer",
    "Reducing the price of a product",
    "Increasing production capacity",
  ], 0, {
    explanation: "Cross-selling offers a related but different product to a customer who already bought something else (e.g., selling a case with a new phone).",
  }),
  mc("rg-levers-upsell", 2, "'Share of wallet' refers to:", [
    "The percentage of a customer's total spending in a category that goes to your company",
    "The total cash a company has in the bank",
    "The percentage of revenue that is profit",
    "The number of wallets sold",
  ], 0, {
    explanation: "Share of wallet measures how much of a customer's total category spend you're capturing versus competitors.",
  }),
];

export const rgRetentionAcquisition: Question[] = [
  mc("rg-retention-acquisition", 2, "A subscription business is deciding whether to invest more in acquiring new customers or retaining existing ones. Which factor most favors prioritizing RETENTION?", [
    "Acquiring a new customer costs significantly more than retaining an existing one",
    "The company has unlimited marketing budget",
    "Existing customers never churn",
    "New customers always spend more than existing ones",
  ], 0, {
    explanation: "It's a well-established pattern that acquisition typically costs more than retention, which is why many growth cases favor retention-focused levers when churn is high.",
  }),
  selectAll("rg-retention-acquisition", 3, "Which actions primarily target improving RETENTION (as opposed to acquisition)?", [
    "Launching a customer loyalty program",
    "Running a paid search campaign for new users",
    "Improving customer support response times",
    "Buying a billboard ad in a new city",
    "Adding proactive check-ins for at-risk accounts",
  ], [0, 2, 4], {
    explanation: "Loyalty programs, better support, and proactive at-risk outreach all target keeping existing customers. Paid search and billboard ads target NEW customer acquisition.",
  }),
];
