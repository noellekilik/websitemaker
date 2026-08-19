import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m20";

export const M20_SKILLS: Skill[] = [
  {
    id: "star-plus-method",
    code: "T.1",
    name: "The STAR+ Method",
    moduleId: M,
    categoryId: "m20-behavioral",
    summary: "Situation, Task, Action, Result, Reflection — the structure for answering any behavioral/fit question.",
    lesson: {
      whatIsIt: "STAR+ structures a personal story: Situation (brief context), Task (what you specifically needed to achieve), Action (what YOU did, in detail), Result (the concrete outcome), and Reflection (what you learned or would do differently) — the '+' that goes beyond basic STAR.",
      whyItMatters: "Behavioral questions ('tell me about a time you...') are scored on structure and specificity just as rigorously as case math — a rambling, structureless answer underperforms even with a great underlying story.",
      formula: "Situation → Task → Action → Result → Reflection",
      workedExample: {
        setup: "Answer 'Tell me about a time you led a team through a conflict' using STAR+, briefly.",
        steps: [
          "Situation: Two team members disagreed sharply on our project's direction during a tight deadline.",
          "Task: As team lead, I needed to resolve the conflict without derailing the timeline.",
          "Action: I met with each person individually, identified the shared underlying goal, then facilitated a joint session to align on a hybrid approach.",
          "Result: We shipped on time, and both team members later said they felt heard.",
          "Reflection: I learned to address conflict privately first before bringing people together, which de-escalated tension before the group discussion.",
        ],
        answer: "A tight, five-part story rather than a rambling anecdote.",
      },
      commonTrap: "Spending 90% of the answer on Situation/Task (context) and rushing through Action (what YOU actually did) — Action is usually what interviewers care about most.",
      yourTurn: {
        prompt: "What does the '+' in STAR+ add beyond the classic STAR method?",
        kind: "short-answer",
        answer: "reflection",
        explanation: "STAR+ adds a Reflection step — what you learned or would do differently.",
      },
    },
    questions: [
      sq({
        skillId: "star-plus-method",
        level: 2,
        kind: "ordering",
        prompt: "Put the STAR+ components in the correct order.",
        orderItems: ["Result", "Situation", "Reflection", "Action", "Task"],
        answer: ["Situation", "Task", "Action", "Result", "Reflection"],
        steps: ["The STAR+ order is Situation, Task, Action, Result, Reflection."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "star-plus-method",
        level: 3,
        kind: "error-identification",
        prompt: "A candidate's story spends 4 minutes describing the company and team background, then says 'so basically we fixed it and it worked out' in 10 seconds. What's the core flaw?",
        options: opts(
          "Far too much time on Situation/Task and almost none on Action and Result — the exact opposite of what interviewers want to hear",
          "The story is too short overall",
          "There's nothing wrong with this balance",
          "The story needs more company background, not less"
        ),
        answer: "a",
        steps: ["Interviewers want to hear mostly about YOUR specific actions and the concrete result — heavy context with almost no Action/Result detail is a common and costly mistake."],
        mistakeType: "Communication",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "common-behavioral-questions",
    code: "T.2",
    name: "Common Behavioral Question Categories",
    moduleId: M,
    categoryId: "m20-behavioral",
    summary: "The recurring question categories: Tell Me About Yourself, Why Consulting, Why This Firm, Leadership, Conflict, Failure, Initiative, Teamwork, Influence, Feedback, Strengths, Weaknesses.",
    lesson: {
      whatIsIt: "Nearly all behavioral questions fall into a predictable set of categories. Preparing 1-2 flexible stories that can be adapted to cover MULTIPLE categories is far more efficient than preparing a totally unique story for every possible question.",
      whyItMatters: "Walking in with a small, versatile story bank means you're never caught flat-footed by an unexpected behavioral question.",
      formula: "Categories: Self-intro • Why Consulting • Why This Firm • Leadership • Conflict • Failure • Initiative • Teamwork • Influence • Feedback • Strengths • Weaknesses",
      workedExample: {
        setup: "A single story about leading a student club project through a budget cut could answer which categories?",
        steps: [
          "Leadership: you led the team.",
          "Initiative: you proactively found a solution to the budget cut.",
          "Conflict (if applicable): if the team disagreed on how to handle the cut.",
        ],
        answer: "One well-chosen story, told with slightly different emphasis, can flexibly answer 2-3 different behavioral categories.",
      },
      commonTrap: "Preparing a rigid, single-purpose story for every possible question instead of a smaller set of flexible, multi-purpose stories.",
      yourTurn: {
        prompt: "Is it more efficient to prepare 12 unique stories for 12 question types, or 4-5 flexible stories that adapt to multiple types?",
        kind: "short-answer",
        answer: "4-5 flexible stories",
        explanation: "A smaller set of versatile, well-rehearsed stories is far more manageable and reliable under interview pressure.",
      },
    },
    questions: [
      sq({
        skillId: "common-behavioral-questions",
        level: 2,
        kind: "matching",
        prompt: "Match each interview question to its behavioral category.",
        matchPairs: [
          { left: "\"Tell me about a time you disagreed with a teammate.\"", right: "Conflict" },
          { left: "\"Tell me about a time you didn't meet a goal.\"", right: "Failure" },
          { left: "\"Tell me about a time you took action without being asked.\"", right: "Initiative" },
          { left: "\"Why do you want to work here specifically?\"", right: "Why This Firm" },
        ],
        answer: {
          "\"Tell me about a time you disagreed with a teammate.\"": "Conflict",
          "\"Tell me about a time you didn't meet a goal.\"": "Failure",
          "\"Tell me about a time you took action without being asked.\"": "Initiative",
          "\"Why do you want to work here specifically?\"": "Why This Firm",
        },
        steps: ["Each classic prompt maps to one of the standard behavioral categories."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "story-bank-building",
    code: "T.3",
    name: "Building Your Personal Story Bank",
    moduleId: M,
    categoryId: "m20-behavioral",
    summary: "Turning your real experiences into a reusable, structured set of STAR+ stories saved for interview prep.",
    lesson: {
      whatIsIt: "A story bank is a personal, saved collection of your best STAR+ stories, each tagged with which behavioral categories it can answer, so you can quickly retrieve and adapt them under pressure.",
      whyItMatters: "Building this bank BEFORE interviews (not improvising during them) is what makes behavioral answers feel natural instead of rehearsed-sounding or panicked.",
      formula: "For each story: Situation, Task, Action, Result, Reflection + tags for which questions it could answer",
      workedExample: {
        setup: "How would you tag a story about resolving a disagreement with a group project partner over direction, which ultimately led to a better outcome?",
        steps: [
          "Primary tag: Conflict",
          "Secondary tags: Leadership (if you drove the resolution), Influence (if you changed their mind), Teamwork",
        ],
        answer: "One story, multiple tags — ready to be pulled for several different questions.",
      },
      commonTrap: "Writing stories only once, right before an interview, instead of building and refining a bank over time.",
      yourTurn: {
        prompt: "Should each story in your bank be tagged with just one behavioral category, or can it be tagged with several?",
        kind: "short-answer",
        answer: "several",
        explanation: "A well-chosen story can often flexibly serve multiple behavioral question categories.",
      },
    },
    questions: [
      sq({
        skillId: "story-bank-building",
        level: 2,
        kind: "short-answer",
        prompt: "Name one benefit of building a story bank well before your actual interviews, rather than improvising on the spot.",
        answer: ["more natural delivery", "less panic", "can prepare and refine stories", "confidence"],
        steps: ["Preparing in advance lets you refine the story's structure and specificity over time, so your delivery sounds natural and confident rather than rehearsed or panicked."],
        mistakeType: "Communication",
      }),
    ],
    generatorIds: [],
  },
];
