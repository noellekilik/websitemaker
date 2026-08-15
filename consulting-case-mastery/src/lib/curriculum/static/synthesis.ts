import type { Question } from "@/lib/types";
import { mc, matching, open } from "./helpers";

export const synSoWhat: Question[] = [
  mc("syn-so-what", 2, "After calculating that a client's market share fell from 22% to 18%, what should you do NEXT?", [
    "Explain what this means for the client (the 'so what') and propose what to investigate next",
    "Move immediately to the next unrelated calculation",
    "Restate the numbers again with no interpretation",
    "End the case",
  ], 0, {
    explanation: "A number alone isn't an insight - always follow a calculation with its business implication and a next step.",
    whyItMatters: "Interviewers are explicitly listening for 'so what' - it's one of the most commonly cited differentiators between average and excellent candidates.",
  }),
  open("syn-so-what", 3, "You've calculated that Segment A generates 70% of profit from only 30% of customers. What is the 'so what' - the business implication - of this finding?", {
    sampleAnswer: "Segment A is dramatically more valuable per customer than the rest of the base, which suggests the client should prioritize retaining and growing Segment A specifically (e.g., through targeted service or loyalty investment), and should investigate what makes Segment A different so those traits can be used to identify or create more customers like them.",
    keywords: ["prioritize", "retain", "disproportionate", "value", "segment A"],
    explanation: "The insight isn't the stat itself - it's the implication that resource allocation and strategy should concentrate around the highest-value segment.",
    whyItMatters: "Synthesizing a data pattern into a clear implication is exactly what 'so what' thinking looks like in practice.",
    hints: ["Don't just restate the numbers - what should the client DO differently because of this?", "Think about where the client should focus limited resources."],
    mistakeType: "communication",
  }),
];

export const synObservationImplication: Question[] = [
  matching("syn-observation-implication", 3, "Match each raw observation to its correct business implication.", [
    { left: "Customer churn is highest among customers who never used the mobile app", right: "The company should investigate whether app onboarding/adoption drives retention" },
    { left: "80% of revenue comes from the top 10% of customers", right: "The company is highly dependent on a small set of key accounts - concentration risk" },
    { left: "New store openings are profitable within 6 months in urban areas, but take 3 years in rural areas", right: "Future expansion should prioritize urban locations for faster payback" },
  ], {
    explanation: "Synthesis means connecting a specific data pattern to what it implies for decisions or risk - not just restating the pattern.",
    whyItMatters: "This observation → implication move is the connective tissue between 'exhibit interpretation' and 'recommendation.'",
  }),
];

export const synUpdatedHypothesis: Question[] = [
  open("syn-updated-hypothesis", 4, "Your original hypothesis was 'the profit decline is due to rising costs.' New data shows costs are flat, but average price fell 12% due to heavy discounting. State your UPDATED hypothesis and your next analysis step.", {
    sampleAnswer: "Updated hypothesis: the profit decline is driven by aggressive discounting eroding average price, not cost increases. Next step: I'd analyze which products/segments/channels are being discounted most heavily and why (competitive pressure? inventory clearance? sales incentive structure?) to determine whether discounting is a deliberate, justified strategy or an unmanaged leak in pricing discipline.",
    keywords: ["discounting", "price", "updated", "investigate", "why"],
    explanation: "A strong response explicitly restates a NEW, more specific hypothesis grounded in the latest data, then proposes a concrete next analytical step.",
    whyItMatters: "Interviewers use these 'update your hypothesis' moments specifically to see whether you're rigidly attached to your first idea or genuinely following the evidence.",
    hints: ["State a new hypothesis that reflects the new data, not the old one.", "Propose a SPECIFIC next analysis, not a vague 'look into it further.'"],
    mistakeType: "structure",
  }),
];
