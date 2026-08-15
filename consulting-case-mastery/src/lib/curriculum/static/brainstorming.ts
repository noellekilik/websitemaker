import type { Question } from "@/lib/types";
import { mc, open } from "./helpers";

export interface BrainstormPrompt {
  id: string;
  prompt: string;
  sampleCategories: { category: string; ideas: string[] }[];
}

export const BRAINSTORM_PROMPTS: BrainstormPrompt[] = [
  {
    id: "bs-airline-profit",
    prompt: "How could an airline increase profit?",
    sampleCategories: [
      { category: "Increase revenue", ideas: ["Add new routes", "Raise fares on high-demand routes", "Introduce premium cabin tiers", "Sell more ancillary services (bags, seats, wifi)", "Improve loyalty program monetization"] },
      { category: "Reduce costs", ideas: ["Improve fuel efficiency / fleet modernization", "Optimize crew scheduling", "Renegotiate airport/gate fees", "Reduce flight delays (which are costly)"] },
      { category: "Improve utilization", ideas: ["Increase load factor (fill more seats)", "Reduce aircraft turnaround time", "Better route/schedule optimization"] },
    ],
  },
  {
    id: "bs-starbucks-revenue",
    prompt: "How could Starbucks increase revenue?",
    sampleCategories: [
      { category: "More customers", ideas: ["New store locations", "Expand into new countries", "Delivery partnerships"] },
      { category: "More frequency/basket size", ideas: ["Loyalty app promotions", "New product lines (food, merchandise)", "Seasonal limited-time offers"] },
      { category: "Pricing", ideas: ["Selective price increases on premium drinks", "Bundle/subscription pricing"] },
      { category: "Channels", ideas: ["Grocery store retail products", "Drive-thru-only smaller formats"] },
    ],
  },
  {
    id: "bs-hospital-wait-time",
    prompt: "How could a hospital reduce emergency room wait times?",
    sampleCategories: [
      { category: "Increase capacity", ideas: ["Add staff during peak hours", "Add more beds/exam rooms", "Cross-train staff for flexibility"] },
      { category: "Improve triage/process", ideas: ["Better triage to route non-urgent cases elsewhere", "Streamline check-in/registration", "Parallel-process lab work"] },
      { category: "Divert demand", ideas: ["Urgent care partnerships for non-emergencies", "Telehealth for minor issues", "Patient education on when to use ER"] },
    ],
  },
  {
    id: "bs-bank-younger-customers",
    prompt: "How could a bank attract younger customers?",
    sampleCategories: [
      { category: "Product", ideas: ["No-fee digital-first checking accounts", "Financial literacy tools/content", "Micro-investing features"] },
      { category: "Channel", ideas: ["Mobile-first / app-only experience", "Social media presence and partnerships", "Campus partnerships"] },
      { category: "Value proposition", ideas: ["Student loan assistance tools", "Rewards tailored to younger spending habits", "Referral incentives"] },
    ],
  },
];

export const bsCategoryFirst: Question[] = [
  mc("bs-category-first", 2, "What is the recommended approach for brainstorming in a case interview?", [
    "Generate categories (buckets) first, then generate specific ideas within each category",
    "List every idea that comes to mind with no organization",
    "Only give one single best idea and stop",
    "Ask the interviewer to brainstorm for you",
  ], 0, {
    explanation: "Category-first brainstorming (e.g., revenue vs. cost vs. capacity) keeps your ideas organized and demonstrates structured thinking, rather than a disorganized list.",
    whyItMatters: "This is the single technique that most improves the QUALITY (not just quantity) of a brainstorm under time pressure.",
  }),
  mc("bs-category-first", 2, "After generating ideas across categories, what is the recommended final step?", [
    "Prioritize the ideas - identify which 2-3 are most promising and why",
    "Present all ideas as equally important with no prioritization",
    "Discard all ideas and start over",
    "Only mention the very first idea you thought of",
  ], 0, {
    explanation: "Category first, ideas second, prioritize third - ending with prioritization shows business judgment, not just creativity.",
  }),
];

export const bsStrongVsWeak: Question[] = [
  mc("bs-strong-weak-ideas", 3, "Which of these is the STRONGER brainstorming idea for 'how could a grocery chain increase profit'?", [
    "Reduce shrinkage (theft/spoilage) in the produce section, which industry data suggests is often 3-5% of produce revenue",
    "Make the stores prettier",
    "Try harder",
    "Hope that customers spend more",
  ], 0, {
    explanation: "A strong idea is specific, plausible, and tied to a real, sizeable lever - vague ideas without a clear mechanism are weak, even if well-intentioned.",
    commonTrap: "Generating ideas that sound nice but have no clear mechanism for how they'd actually move profit.",
  }),
];

export const bsIdeaGeneration: Question[] = BRAINSTORM_PROMPTS.map((p) =>
  open(p.id, 3, p.prompt, {
    sampleAnswer: p.sampleCategories.map((c) => `${c.category}: ${c.ideas.join("; ")}`).join(" | "),
    keywords: p.sampleCategories.flatMap((c) => c.ideas.slice(0, 2)),
    explanation: p.sampleCategories.map((c) => `${c.category} - ${c.ideas.join(", ")}`).join("\n"),
    whyItMatters: "Timed brainstorming under pressure is exactly what happens in a live case interview.",
    hints: ["Start with 2-3 categories (buckets), then fill in specific ideas under each.", "Aim for both revenue/growth ideas AND cost/efficiency ideas where relevant."],
    mistakeType: "structure",
    type: "case-prompt",
  })
);
