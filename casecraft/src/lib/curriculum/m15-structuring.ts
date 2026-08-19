import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m15";

export const M15_SKILLS: Skill[] = [
  {
    id: "mece-issue-trees",
    code: "P.1",
    name: "MECE & Issue Trees",
    moduleId: M,
    categoryId: "m15-structuring",
    summary: "Breaking an ambiguous problem into branches that don't overlap and don't leave anything out.",
    lesson: {
      whatIsIt: "MECE stands for Mutually Exclusive, Collectively Exhaustive — a structure where the branches don't overlap (mutually exclusive) and together cover the whole problem (collectively exhaustive). An issue tree is a visual breakdown of a problem into MECE branches, often broken down further at each level.",
      whyItMatters: "MECE structuring is the single skill interviewers say separates strong candidates from weak ones — it shows you can organize ambiguity logically.",
      formula: "Top problem → 2-4 MECE branches → each branch split further as needed",
      workedExample: {
        setup: "Structure the question: 'Why did this company's profit decline?'",
        steps: [
          "Branch 1: Revenue declined (price fell OR volume fell)",
          "Branch 2: Costs increased (fixed costs rose OR variable costs rose)",
          "These two branches don't overlap (mutually exclusive) and together explain any profit decline (collectively exhaustive).",
        ],
        answer: "A clean two-branch MECE tree: Revenue decline vs. Cost increase.",
      },
      commonTrap: "Creating branches that overlap (e.g., 'marketing problems' and 'customer acquisition problems' as separate branches, when acquisition IS a marketing problem).",
      yourTurn: {
        prompt: "Are 'increase revenue' and 'reduce costs' mutually exclusive ways to grow profit?",
        kind: "short-answer",
        answer: "yes",
        explanation: "They act on completely different sides of the Profit = Revenue - Cost equation, with no overlap.",
      },
    },
    questions: [
      sq({
        skillId: "mece-issue-trees",
        level: 3,
        kind: "error-identification",
        prompt: "A candidate structures a growth case as: (1) new customers, (2) marketing spend, (3) retention. What's the MECE problem?",
        options: opts(
          "'Marketing spend' isn't a parallel category to the other two — it's a TOOL that could be used to drive either 'new customers' or 'retention', causing overlap",
          "There is no MECE problem here",
          "There should be only one branch",
          "Retention shouldn't be included at all"
        ),
        answer: "a",
        steps: ["'New customers' and 'retention' are genuine, non-overlapping outcome categories.", "'Marketing spend' is a different KIND of thing (an input/tool) that could influence either branch, so listing it as a third parallel branch breaks mutual exclusivity."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "mece-issue-trees",
        level: 4,
        kind: "structure-building",
        prompt: "Build a MECE issue tree (2-3 top-level branches) for: 'Should this company enter the Canadian market?'",
        answer: [
          "is the market attractive (size, growth, competition)",
          "can we win (right to win, capabilities)",
          "economics and execution (costs, payback, regulatory feasibility)",
        ],
        steps: ["A strong structure separates market attractiveness, competitive right-to-win, and economics/execution feasibility — mirroring the four-question market entry framework, condensed into non-overlapping branches."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "hypothesis-driven-approach",
    code: "P.2",
    name: "Hypothesis-Driven Structuring",
    moduleId: M,
    categoryId: "m15-structuring",
    summary: "Forming an initial best guess about the answer, then structuring your analysis to test it — rather than boiling the ocean.",
    lesson: {
      whatIsIt: "A hypothesis is an informed, testable initial guess about the answer to the case question, formed from the information available so far. A hypothesis-driven approach structures your analysis around confirming or rejecting that guess efficiently, rather than exhaustively analyzing everything with equal priority.",
      whyItMatters: "Real consultants work this way under real time and budget constraints — testing your ability to prioritize is a core part of the interview.",
      formula: "Form initial hypothesis → identify what data would prove/disprove it → prioritize gathering THAT data first",
      workedExample: {
        setup: "A retailer's margin fell only in stores that opened in the last 12 months. What hypothesis should you form, and what would you check first?",
        steps: [
          "Hypothesis: new stores haven't yet reached mature operating efficiency (ramp-up effect), rather than a broader systemic problem.",
          "Check first: compare cost structure and volume of new stores vs. their performance in month 1, 6, 12 — is there a ramp-up curve?",
        ],
        answer: "A focused hypothesis narrows your next data request instead of asking for everything at once.",
      },
      commonTrap: "Refusing to form any hypothesis and instead asking for every possible piece of data 'just in case' — this signals unstructured thinking, not thoroughness.",
      yourTurn: {
        prompt: "Should a hypothesis be treated as a fixed final answer, or as a guess you're willing to update with new data?",
        kind: "short-answer",
        answer: "a guess you're willing to update",
        explanation: "A hypothesis is provisional — you update or discard it as new data comes in.",
      },
    },
    questions: [
      sq({
        skillId: "hypothesis-driven-approach",
        level: 3,
        kind: "multiple-choice",
        prompt: "What's the main risk of NOT using a hypothesis-driven approach in a case?",
        options: opts(
          "You may spend all your limited time gathering data broadly instead of efficiently testing the most likely explanation",
          "You'll definitely get the wrong final answer",
          "The interviewer will refuse to give you any data",
          "There is no real risk"
        ),
        answer: "a",
        steps: ["Without a working hypothesis to prioritize your questions, you risk spreading limited case time across many equally-weighted, unfocused data requests."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "prioritization-in-structuring",
    code: "P.3",
    name: "Prioritizing Branches of a Structure",
    moduleId: M,
    categoryId: "m15-structuring",
    summary: "Once you've built a MECE tree, choosing which branch to actually investigate first.",
    lesson: {
      whatIsIt: "Prioritization means explicitly stating which branch of your structure you'd investigate first and WHY — based on likely impact, available data, or what the client already suspects.",
      whyItMatters: "A great MECE tree with no prioritization leaves the interviewer wondering if you can actually drive an investigation forward, not just organize one on paper.",
      formula: "Prioritize the branch most likely to (a) explain the largest share of the problem, or (b) be quickly testable with available data.",
      workedExample: {
        setup: "You've structured a profit decline into Revenue and Cost branches. The client mentions costs have been stable for years. Which branch do you prioritize?",
        steps: [
          "Given that costs are known to be stable, the Revenue branch is more likely to explain the decline.",
          "Prioritize investigating price and volume drivers first.",
        ],
        answer: "Prioritize the Revenue branch, using the context clue the client already gave you.",
      },
      commonTrap: "Announcing a full structure but never stating which branch you'd tackle first — leaving the case directionless.",
      yourTurn: {
        prompt: "If a client mentions 'we haven't changed pricing in 3 years,' which branch of a profit-decline tree should you likely deprioritize?",
        kind: "short-answer",
        answer: "price",
        explanation: "Since price is confirmed unchanged, it's less likely to be the driver — deprioritize it relative to volume and cost.",
      },
    },
    questions: [
      sq({
        skillId: "prioritization-in-structuring",
        level: 4,
        kind: "multiple-choice",
        prompt: "A candidate presents a perfect 4-branch MECE structure but says 'I'd look into all four equally.' What's missing?",
        options: opts(
          "A clear prioritization of which branch to investigate first and why",
          "A fifth branch",
          "Nothing — this is the ideal answer",
          "The structure should have been 8 branches instead of 4"
        ),
        answer: "a",
        steps: ["A complete answer doesn't just lay out MECE branches — it also prioritizes them based on likely impact or available clues, showing you can actually drive the investigation forward."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "structure-scoring",
    code: "P.4",
    name: "Evaluating the Quality of a Structure",
    moduleId: M,
    categoryId: "m15-structuring",
    summary: "The five dimensions used to judge whether a case structure is actually strong: relevance, overlap, completeness, specificity, prioritization.",
    lesson: {
      whatIsIt: "A strong structure is judged on: Relevance (does it address the actual question asked?), Overlap (are branches truly distinct — MECE?), Completeness (does it cover the full problem space?), Specificity (are branches concrete enough to act on, not vague buzzwords?), and Prioritization (is there a clear starting point?).",
      whyItMatters: "This is exactly the rubric used to grade your structure in a real interview — practicing self-scoring against it sharpens your structuring fast.",
      formula: "Score a structure on: Relevance • Overlap (lower=better) • Completeness • Specificity • Prioritization",
      workedExample: {
        setup: "A candidate structures 'how to grow revenue' as: 'marketing,' 'sales,' and 'be more efficient.' Score this structure.",
        steps: [
          "Relevance: partially — 'efficiency' is a cost lever, not really a revenue lever, so it's off-topic.",
          "Overlap: high overlap between 'marketing' and 'sales' — not clearly distinct.",
          "Specificity: very low — these are vague buzzwords, not concrete branches.",
        ],
        answer: "A weak structure: irrelevant branch included, overlapping categories, and low specificity.",
      },
      commonTrap: "Building a structure that sounds sophisticated (uses business buzzwords) but is actually vague, overlapping, or off-topic when scored rigorously.",
      yourTurn: {
        prompt: "If two branches of a structure clearly overlap, which quality dimension is violated: Completeness, or Overlap (MECE)?",
        kind: "short-answer",
        answer: "overlap",
        explanation: "Overlapping branches violate the 'mutually exclusive' half of MECE.",
      },
    },
    questions: [
      sq({
        skillId: "structure-scoring",
        level: 4,
        kind: "multiple-choice",
        prompt: "A structure for 'why is customer satisfaction declining' includes branches for Product Quality, Customer Service, and Pricing, but completely omits Delivery/Fulfillment Speed — a known pain point the client mentioned earlier. Which dimension is weakest?",
        options: opts("Completeness", "Overlap", "Specificity", "Relevance"),
        answer: "a",
        steps: ["Omitting a known, relevant driver (delivery speed) that the client already flagged is a completeness gap — the structure doesn't cover the full problem space."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
];
