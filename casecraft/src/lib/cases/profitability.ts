import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const FRESHFORK_CASE: MiniCase = {
  id: "case-freshfork-profitability",
  title: "FreshFork: A Profitability Puzzle",
  clientName: "FreshFork",
  caseType: "profitability",
  industry: "Restaurants",
  difficulty: 3,
  briefing:
    "Your client is FreshFork, a 50-location fast-casual restaurant chain. Revenue per restaurant has been flat for two years, but operating margin fell from 13% to 2% over the same period. The CEO wants to know what's going on and what to do about it.",
  stages: [
    {
      id: "s1",
      interviewerPrompt:
        "Before we dive into data — what would you investigate first to explain a margin decline when revenue is flat?",
      question: {
        kind: "multiple-choice",
        prompt: "What would you investigate first?",
        options: opts(
          "Whether costs (fixed or variable) have risen, since revenue is flat and margin is falling",
          "Whether the CEO is well-liked by employees",
          "The company's stock ticker symbol",
          "How many social media followers FreshFork has"
        ),
        answer: "a",
        explanation:
          "Since Profit = Revenue − Cost and revenue is flat, a falling margin (Profit/Revenue) must be driven by rising costs — that's the natural first branch to investigate.",
      },
    },
    {
      id: "s2",
      interviewerPrompt:
        "Good instinct. Here's a cost breakdown per restaurant, comparing this year to two years ago.",
      exhibit: {
        table: {
          columns: ["Cost Category", "2 Years Ago (% of Revenue)", "This Year (% of Revenue)"],
          rows: [
            ["Food (COGS)", "30%", "31%"],
            ["Labor", "28%", "29%"],
            ["Rent", "15%", "24%"],
            ["Other Opex", "14%", "14%"],
          ],
        },
      },
      question: {
        kind: "multiple-choice",
        prompt: "Which cost category is the primary driver of the margin decline?",
        options: opts("Rent (jumped from 15% to 24% of revenue)", "Food/COGS", "Labor", "Other Opex"),
        answer: "a",
        explanation:
          "Rent jumped 9 points of revenue while every other category moved only ~1 point or stayed flat — rent is clearly the dominant driver here.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "You're right — rent is the story. Digging further: FreshFork renegotiated leases 18 months ago and also signed 8 new locations in premium downtown areas with much higher rent per square foot. What would you ask next?",
      question: {
        kind: "multiple-choice",
        prompt: "What's the most useful next question?",
        options: opts(
          "Are the 8 new premium-rent locations generating enough incremental revenue and traffic to justify their higher rent, or are they dragging the average down?",
          "What color are the restaurant's chairs?",
          "How many years has the CEO worked there?",
          "What is the exact founding date of the company?"
        ),
        answer: "a",
        explanation:
          "Since revenue per restaurant is flat despite these premium locations presumably being in high-traffic areas, it's critical to check whether those specific stores are underperforming relative to their (much higher) rent cost.",
      },
    },
    {
      id: "s4",
      interviewerPrompt:
        "Correct. Data shows: the 8 new downtown locations pay 3x the rent per square foot of legacy locations, but only generate 1.4x the revenue. The other 42 legacy locations are performing in line with historical trends.",
      exhibit: {
        table: {
          columns: ["Location Type", "Count", "Rent Index (legacy=1.0x)", "Revenue Index (legacy=1.0x)"],
          rows: [
            ["Legacy locations", "42", "1.0x", "1.0x"],
            ["New downtown locations", "8", "3.0x", "1.4x"],
          ],
        },
      },
      question: {
        kind: "short-answer",
        prompt: "In 1-2 sentences, what's your diagnosis of the root cause?",
        answer: [
          "the new downtown locations have rent costs that outpaced their revenue",
          "premium rent locations are unprofitable relative to their higher cost",
        ],
        explanation:
          "The 8 new downtown locations are paying disproportionately high rent (3x) relative to the modest revenue premium they generate (1.4x) — this mismatch is dragging down company-wide margin even though legacy stores are healthy.",
      },
    },
  ],
  finalPrompt:
    "Give your final recommendation to the CEO using the Answer → Support → Risk → Next Step structure.",
  finalGuidance:
    "A strong answer: (Answer) Don't sign more premium-rent leases at this rent/revenue ratio, and renegotiate or reconsider the 8 underperforming downtown leases. (Support) Rent rose 9 points of revenue almost entirely from these 8 locations, whose revenue premium (1.4x) doesn't come close to justifying their rent premium (3x); the other 42 locations remain healthy. (Risk) Exiting leases early may carry termination costs, and downtown locations may still be building brand awareness that pays off later. (Next step) Renegotiate the weakest downtown leases and pause new premium-rent signings until a clearer revenue ramp-up is confirmed at existing downtown stores.",
};
