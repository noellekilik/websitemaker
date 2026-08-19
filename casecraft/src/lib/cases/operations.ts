import { MiniCase } from "../types";
import { opts } from "./caseHelpers";

export const FERRO_OPERATIONS_CASE: MiniCase = {
  id: "case-ferro-operations",
  title: "Ferro Manufacturing: The Bottleneck Problem",
  clientName: "Ferro Manufacturing",
  caseType: "operations",
  industry: "Manufacturing",
  difficulty: 3,
  briefing:
    "Ferro Manufacturing runs a plant producing industrial valves. Despite recent investment in faster cutting equipment, total plant output hasn't increased. The plant manager is confused and has asked for your help.",
  stages: [
    {
      id: "s1",
      interviewerPrompt: "Here is the plant's process, with the capacity of each step.",
      exhibit: {
        table: {
          columns: ["Process Step", "Capacity (units/hour)"],
          rows: [
            ["Cutting (recently upgraded)", "150"],
            ["Welding", "70"],
            ["Finishing", "85"],
            ["Quality Inspection", "95"],
          ],
        },
      },
      question: {
        kind: "numeric",
        prompt: "What is the plant's maximum throughput, in units/hour?",
        answer: 70,
        explanation: "Throughput is capped by the slowest step (the bottleneck) — Welding at 70 units/hour.",
      },
    },
    {
      id: "s2",
      interviewerPrompt: "Why didn't upgrading Cutting improve total plant output?",
      question: {
        kind: "multiple-choice",
        prompt: "Why not?",
        options: opts(
          "Cutting was never the bottleneck — Welding (70/hour) was already the constraint, both before and after the Cutting upgrade",
          "The upgrade must have been installed incorrectly",
          "Cutting is unrelated to plant throughput",
          "The plant needs to upgrade Cutting even further"
        ),
        answer: "a",
        explanation:
          "Since Welding (70/hour) was already slower than Cutting even before the upgrade, making Cutting even faster couldn't possibly raise total throughput — the investment was misallocated.",
      },
    },
    {
      id: "s3",
      interviewerPrompt:
        "The plant manager is now considering investing $500,000 to raise Welding's capacity to 90 units/hour. What would you check before recommending this?",
      question: {
        kind: "short-answer",
        prompt: "What's the key question to ask before recommending this investment?",
        answer: [
          "what becomes the new bottleneck",
          "check whether finishing (85) becomes the new constraint",
        ],
        explanation:
          "If Welding rises to 90/hour, Finishing (85/hour) becomes the NEW bottleneck — so throughput would only rise to 85/hour, not 90. You should verify the investment's expected throughput gain against the next-tightest constraint before recommending it.",
      },
    },
    {
      id: "s4",
      interviewerPrompt: "Correct instinct. Given that, what is the REALISTIC new plant throughput after the $500K Welding investment (raising Welding to 90/hour), holding all other steps constant?",
      question: {
        kind: "numeric",
        prompt: "What is the new plant throughput, in units/hour?",
        answer: 85,
        explanation: "With Welding raised to 90/hour, Finishing (85/hour) becomes the new bottleneck — throughput rises to 85/hour, a gain of 15/hour from the original 70.",
      },
    },
  ],
  finalPrompt: "Give your final operations recommendation using Answer → Support → Risk → Next Step.",
  finalGuidance:
    "Strong answer: (Answer) Proceed with the Welding investment, but recognize the realistic gain is to 85/hour (not 90), and plan a follow-on investment in Finishing to fully capture the upside. (Support) Welding is confirmed as the current bottleneck (70/hour); raising it to 90/hour yields a real throughput gain to 85/hour, a 21% improvement — meaningful even though Finishing becomes the new constraint. (Risk) The $500K investment's ROI should be evaluated against this realistic 85/hour figure, not the full 90/hour, to avoid overstating the payback. (Next step) Model the ROI using 85/hour, and scope a smaller follow-on investment in Finishing to unlock the next tranche of throughput.",
};
