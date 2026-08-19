import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const QUILLSOFT_GROWTH_CASE: MiniCase = {
  id: "case-quillsoft-growth",
  title: "QuillSoft: Stalled Growth",
  clientName: "QuillSoft",
  caseType: "growth",
  industry: "SaaS / Software",
  difficulty: 4,
  briefing:
    "QuillSoft is a B2B project-management SaaS company. Revenue growth has slowed from 40% YoY to 8% YoY over the last two years, and the CEO wants a growth strategy to reaccelerate.",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "How would you structure a diagnosis of slowing growth before recommending new growth levers?",
      question: {
        kind: "multiple-choice",
        prompt: "What's the best first step?",
        options: opts(
          "Break down revenue growth into its components (new customers, expansion revenue, churn) to see which one changed the most",
          "Immediately recommend expanding into 3 new countries",
          "Immediately recommend a 20% price increase",
          "Assume the sales team simply isn't working hard enough"
        ),
        answer: "a",
        explanation:
          "Just like a profitability case, diagnose before recommending — decomposing growth into its components isolates which lever actually changed.",
      },
    },
    {
      id: "s2",
      interviewerPrompt: "Here's the growth decomposition data over the last two years.",
      exhibit: {
        table: {
          columns: ["Component", "2 Years Ago", "This Year"],
          rows: [
            ["New customer growth contribution", "+28 pts", "+10 pts"],
            ["Expansion revenue contribution", "+15 pts", "+13 pts"],
            ["Churn (drag)", "-3 pts", "-15 pts"],
          ],
        },
      },
      question: {
        kind: "multiple-choice",
        prompt: "Which component changed the most and is the primary driver of slowing growth?",
        options: opts("Churn — the drag from churn increased 5x (from -3pts to -15pts)", "New customer growth", "Expansion revenue", "All three equally"),
        answer: "a",
        explanation:
          "New customer growth did decline (28→10 pts), but churn's drag increased far more dramatically (-3 to -15 pts) — a 5x worsening, making it the largest single driver.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "Right. Further data shows churn is concentrated among customers on the entry-level tier who signed up in the last 12 months — their churn rate is 3x higher than customers on higher tiers.",
      question: {
        kind: "short-answer",
        prompt: "What hypothesis would you form, and what would you check next?",
        answer: [
          "entry-tier customers aren't finding enough value",
          "onboarding or product fit issue for entry-tier customers",
        ],
        explanation:
          "A strong hypothesis: entry-tier customers may not be getting enough value or proper onboarding to stay engaged. Next, you'd check onboarding completion rates, feature usage, and support ticket volume specifically for entry-tier customers.",
      },
    },
    {
      id: "s4",
      interviewerPrompt:
        "Good. Using the Growth Matrix (current/new customers × current/new products), which quadrant would a 'fix entry-tier onboarding to reduce churn' initiative fall into?",
      question: {
        kind: "multiple-choice",
        prompt: "Which growth quadrant?",
        options: opts("Penetration (existing customers, existing product)", "Product development", "Market development", "Diversification"),
        answer: "a",
        explanation:
          "Improving retention/engagement among existing customers on the existing product is a penetration play — getting more value out of the current customer base.",
      },
    },
  ],
  finalPrompt: "Give your final growth recommendation using Answer → Support → Risk → Next Step.",
  finalGuidance:
    "Strong answer: (Answer) Prioritize fixing entry-tier onboarding/retention before pursuing new growth levers. (Support) Churn's drag grew 5x and is concentrated in entry-tier, recently-acquired customers — a fixable, high-leverage problem. (Risk) Onboarding fixes take time to show results and may not address customers who've already churned. (Next step) Pilot an improved onboarding flow for new entry-tier signups and measure 90-day retention before scaling further customer acquisition spend.",
};
