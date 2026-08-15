import type { Question } from "@/lib/types";
import { mc, matching, selectAll } from "./helpers";

export const opsVocab: Question[] = [
  matching("ops-process-vocab", 2, "Match each operations term to its definition.", [
    { left: "Throughput", right: "The rate at which a system produces completed output" },
    { left: "Bottleneck", right: "The slowest stage in a process, which limits overall throughput" },
    { left: "Inventory", right: "Goods held in stock, awaiting production, sale, or use" },
    { left: "Labor productivity", right: "Output produced per unit of labor input (e.g., per worker-hour)" },
    { left: "Automation", right: "Using technology/machinery to perform tasks with reduced human labor" },
  ], {
    explanation: "This vocabulary set covers the building blocks of operational analysis.",
    whyItMatters: "Operations cases move fast, and interviewers expect fluency with this vocabulary without needing definitions repeated.",
  }),
  mc("ops-process-vocab", 2, "A warehouse holds 3 months of extra stock 'just in case' of demand spikes. This is an example of managing:", [
    "Inventory (safety stock)",
    "Labor productivity",
    "Automation",
    "Service level agreements only",
  ], 0, {
    explanation: "Extra stock held to buffer against demand uncertainty is inventory (specifically, safety stock).",
  }),
  selectAll("ops-process-vocab", 3, "Which of the following would generally IMPROVE labor productivity?", [
    "Automating a manual, repetitive task",
    "Adding unnecessary approval steps to a process",
    "Better training that reduces errors and rework",
    "Removing a bottleneck step",
    "Increasing downtime for unrelated reasons",
  ], [0, 2, 3], {
    explanation: "Automation, better training, and bottleneck removal all raise output per unit of labor. Adding red tape or downtime does the opposite.",
  }),
];

export const opsServiceLevels: Question[] = [
  mc("ops-service-levels", 3, "A company wants to raise its 'service level' (e.g., % of orders delivered on time) from 90% to 99%. What is a common tradeoff?", [
    "Higher service levels typically require holding more safety inventory or capacity, increasing costs",
    "There is no cost tradeoff - service level is free to increase",
    "Raising service level always reduces costs",
    "Service level has no relationship to inventory or capacity",
  ], 0, {
    explanation: "Pushing service levels higher (especially the 'last few percent') typically requires disproportionately more buffer inventory or capacity, which is costly - a classic operations tradeoff.",
    whyItMatters: "This cost-vs-service tradeoff shows up constantly in supply chain and operations cases.",
  }),
];
