import type { Question } from "@/lib/types";
import { mc, ordering, open } from "./helpers";

export interface BehavioralPrompt {
  id: string;
  category: string;
  prompt: string;
  tips: string[];
}

export const BEHAVIORAL_PROMPTS: BehavioralPrompt[] = [
  { id: "beh-tell-me-about-yourself", category: "Tell Me About Yourself", prompt: "Tell me about yourself.", tips: ["Keep it under 90 seconds.", "Structure: present → past → future (why this leads to consulting).", "End by connecting your background to why you're a fit for the firm."] },
  { id: "beh-why-consulting", category: "Why Consulting?", prompt: "Why are you interested in consulting?", tips: ["Give a specific, personal reason, not a generic answer.", "Reference the variety, learning speed, or problem-solving nature of the work.", "Avoid saying it's 'just for the exit opportunities.'"] },
  { id: "beh-why-firm", category: "Why This Firm?", prompt: "Why do you want to work at this specific firm?", tips: ["Research something distinctive about the firm's culture, practice areas, or people.", "Connect it to your own goals or experiences.", "Avoid generic praise that could apply to any firm."] },
  { id: "beh-leadership", category: "Leadership", prompt: "Tell me about a time you demonstrated leadership.", tips: ["Pick a story where YOUR actions clearly drove the outcome.", "Quantify the result if possible.", "Use STAR+ structure."] },
  { id: "beh-conflict", category: "Conflict", prompt: "Tell me about a time you had a conflict with a teammate.", tips: ["Focus on how you resolved it professionally, not on blaming the other person.", "Show self-awareness about your own role in the conflict.", "End with what you learned or how the relationship improved."] },
  { id: "beh-failure", category: "Failure", prompt: "Tell me about a time you failed.", tips: ["Choose a REAL failure, not a humble-brag disguised as one.", "Own your role in what went wrong without excessive self-criticism.", "Emphasize what you changed afterward."] },
  { id: "beh-initiative", category: "Initiative", prompt: "Tell me about a time you took initiative without being asked.", tips: ["Show you spotted an opportunity or problem others missed.", "Describe the concrete action you took.", "Quantify the impact if possible."] },
  { id: "beh-teamwork", category: "Teamwork", prompt: "Tell me about a time you worked effectively as part of a team.", tips: ["Give credit to the team while still being clear about YOUR specific contribution.", "Pick an example with a genuinely difficult team dynamic, not a trivial one."] },
  { id: "beh-influence", category: "Influence", prompt: "Tell me about a time you persuaded someone to change their mind.", tips: ["Focus on the reasoning/approach you used to influence them, not just the outcome.", "Show you listened to their perspective, not just pushed your own."] },
  { id: "beh-feedback", category: "Feedback", prompt: "Tell me about a time you received difficult feedback.", tips: ["Show genuine openness to the feedback, not defensiveness.", "Describe a concrete change you made as a result."] },
  { id: "beh-strengths", category: "Strengths", prompt: "What is your greatest strength?", tips: ["Choose a strength relevant to consulting (analytical rigor, communication, adaptability).", "Back it up with a brief, specific example."] },
  { id: "beh-weaknesses", category: "Weaknesses", prompt: "What is your greatest weakness?", tips: ["Choose a real weakness, not a disguised strength ('I work too hard').", "Show what you're actively doing to address it."] },
];

export const behStarMethod: Question[] = [
  ordering("beh-star-method", 1, "Put the STAR+ structure for behavioral answers in the correct order.", [
    "Situation - brief context for the story",
    "Task - what you specifically needed to accomplish",
    "Action - the specific steps YOU took",
    "Result - the measurable outcome",
    "Reflection - what you learned or would do differently",
  ], [0, 1, 2, 3, 4], {
    explanation: "STAR+ extends the classic STAR framework with a Reflection step, which shows self-awareness and growth mindset - something plain STAR often misses.",
    whyItMatters: "STAR+ is the standard structure for answering any behavioral question concisely and completely.",
  }),
  mc("beh-star-method", 2, "In the STAR+ method, what is the most common mistake candidates make?", [
    "Spending too much time on Situation/Task and too little on Action and Result",
    "Spending too little time on Situation",
    "Never mentioning a Result at all is preferred",
    "Skipping the Action step is recommended",
  ], 0, {
    explanation: "Candidates often over-explain the background/context and rush through the most important parts: what THEY specifically did, and what happened as a result.",
    commonTrap: "Talking for 2 minutes about context/background and only 15 seconds about your actual actions and the result.",
  }),
  mc("beh-star-method", 1, "What does the 'Reflection' step add to a STAR+ answer?", [
    "It shows self-awareness by explaining what you learned or would do differently",
    "It repeats the Result a second time",
    "It replaces the need for an Action step",
    "It is optional and adds nothing of value",
  ], 0, {
    explanation: "Reflection demonstrates growth mindset and self-awareness, both qualities firms explicitly evaluate in behavioral interviews.",
  }),
];

export const behPrompts: Question[] = BEHAVIORAL_PROMPTS.map((p) =>
  open(p.id, 2, p.prompt, {
    sampleAnswer: `A strong answer follows STAR+ and stays under 2 minutes. Tips for this prompt: ${p.tips.join(" ")}`,
    keywords: ["situation", "action", "result"],
    explanation: p.tips.join(" "),
    whyItMatters: `"${p.prompt}" is one of the most frequently asked behavioral questions - having a polished, specific story ready removes a major source of interview anxiety.`,
    hints: ["Use the STAR+ structure: Situation, Task, Action, Result, Reflection.", "Keep your answer under 2 minutes.", ...p.tips.slice(0, 1)],
    mistakeType: "communication",
    type: "short-answer",
  })
);
