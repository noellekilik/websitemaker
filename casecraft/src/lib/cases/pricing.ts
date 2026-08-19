import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const QUILL_PRICING_CASE: MiniCase = {
  id: "case-quill-pricing",
  title: "Should Quill & Co. Raise Prices?",
  clientName: "Quill & Co.",
  caseType: "pricing",
  industry: "SaaS / Software",
  difficulty: 3,
  briefing:
    "Quill & Co. sells a project-management subscription at $20/user/month and has 100,000 subscribers. The CFO is considering a price increase to $24/user/month and wants your recommendation.",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "What's the first thing you'd want to understand before evaluating this price increase?",
      question: {
        kind: "multiple-choice",
        prompt: "What matters most first?",
        options: opts(
          "How price-sensitive (elastic) customers are likely to be — i.e., how much volume might be lost",
          "The company's office location",
          "The founder's favorite color",
          "How many employees work in HR"
        ),
        answer: "a",
        explanation: "A price change's profit impact depends entirely on the volume response — elasticity is the critical first question.",
      },
    },
    {
      id: "s2",
      interviewerPrompt:
        "Market research suggests this 20% price increase would cause a 12% drop in subscriber volume. Variable cost per subscriber is $4/month (hosting/support).",
      question: {
        kind: "numeric",
        prompt: "What is TOTAL monthly contribution today (at $20 price, 100,000 subscribers), in $?",
        answer: 1600000,
        explanation: "Contribution per subscriber = $20 - $4 = $16. Total = $16 × 100,000 = $1,600,000/month.",
      },
    },
    {
      id: "s3",
      interviewerPrompt: "Now compute the total monthly contribution AFTER the price increase.",
      question: {
        kind: "numeric",
        prompt: "New price is $24, new subscriber count is 88,000 (12% drop from 100,000), variable cost stays $4. What is TOTAL monthly contribution after the change, in $?",
        answer: 1760000,
        explanation: "New contribution per subscriber = $24 - $4 = $20. Total = $20 × 88,000 = $1,760,000/month.",
      },
    },
    {
      id: "s4",
      interviewerPrompt: "Compare the before and after contribution figures.",
      question: {
        kind: "multiple-choice",
        prompt: "Based purely on this contribution math, should Quill & Co. raise the price?",
        options: opts(
          "Yes — total contribution rises from $1.6M to $1.76M/month despite losing subscribers",
          "No — losing any subscribers is always a bad outcome",
          "It's impossible to tell from this data",
          "No — the price increase is too small to matter"
        ),
        answer: "a",
        explanation:
          "Even after losing 12% of subscribers, the higher margin per remaining subscriber more than compensates — total monthly contribution rises by $160,000, a 10% increase.",
      },
    },
  ],
  finalPrompt: "Give your final pricing recommendation using Answer → Support → Risk → Next Step.",
  finalGuidance:
    "Strong answer: (Answer) Yes, proceed with the price increase to $24. (Support) Total contribution rises from $1.6M to $1.76M/month (+10%) even accounting for the expected 12% subscriber loss; this assumes the 12% volume-loss estimate is reasonably accurate. (Risk) If actual churn from the price increase is significantly worse than the 12% estimate (e.g., if a competitor undercuts on price), the math could flip negative — also consider customer sentiment/brand risk. (Next step) Test the price increase on a subset of new signups or a single market segment first to validate the actual elasticity before rolling out company-wide.",
};
