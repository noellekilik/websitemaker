import { MiniCase } from "../types";

export const PETCARE_SIZING_CASE: MiniCase = {
  id: "case-petcare-sizing",
  title: "Sizing the Premium Pet Food Market",
  clientName: "Northbridge Pet Co.",
  caseType: "market-sizing",
  industry: "Consumer Products",
  difficulty: 3,
  briefing:
    "Northbridge Pet Co. is considering launching a premium, subscription-based dog food line in the US and wants to know: how big is the addressable market?",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "How would you structure sizing this market? Walk me through your approach at a high level before doing any math.",
      question: {
        kind: "short-answer",
        prompt: "Describe your sizing approach in 1-2 sentences.",
        answer: [
          "top-down from population to dog owners to premium buyers",
          "population to households with dogs to willingness to pay premium",
        ],
        explanation:
          "A strong approach: start from US population or households, narrow to dog-owning households, then to those willing to pay for a premium/subscription product, then apply frequency and price.",
      },
    },
    {
      id: "s2",
      interviewerPrompt:
        "Good structure. Let's use these rounded assumptions: US households ≈ 136M. Assume 38% of households own at least one dog.",
      question: {
        kind: "numeric",
        prompt: "How many US households own at least one dog (in millions, rounded)?",
        answer: 52,
        tolerance: 3,
        explanation: "136M × 38% ≈ 51.7M ≈ 52M dog-owning households.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "Of dog-owning households, assume 25% would consider a PREMIUM subscription dog food product (vs. regular grocery-store food).",
      question: {
        kind: "numeric",
        prompt: "How many households are in the addressable 'premium-considering' segment (in millions, rounded)?",
        answer: 13,
        tolerance: 1,
        explanation: "52M × 25% = 13M households.",
      },
    },
    {
      id: "s4",
      interviewerPrompt:
        "Assume each of those households would spend about $70/month on a premium subscription, and that realistically 30% of the 'considering' segment actually converts to paying subscribers in year one.",
      exhibit: undefined,
      question: {
        kind: "numeric",
        prompt: "What is the estimated ANNUAL addressable revenue in Year 1 (in $, rounded to nearest $100M)?",
        answer: 3300000000,
        tolerance: 300000000,
        explanation:
          "Subscribers = 13M × 30% = 3.9M households. Annual revenue = 3.9M × $70/month × 12 months = 3.9M × $840 ≈ $3.28B ≈ $3.3B.",
      },
    },
  ],
  finalPrompt: "Synthesize: is this market attractive enough to justify launching the product? Answer with your recommendation and 1-2 supporting points.",
  finalGuidance:
    "A strong synthesis: Yes, directionally attractive — a ~$3.3B Year-1 addressable revenue estimate is a substantial market, even before accounting for multi-year growth as adoption increases. However, flag that this is a rough estimate sensitive to the 'willing to consider premium' (25%) and conversion (30%) assumptions, which should be validated with real customer research before committing significant investment.",
};
