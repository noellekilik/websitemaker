import { FlashcardContent } from "./types";
import { ALL_SKILLS } from "./curriculum";
import { MODULE_BY_ID } from "./curriculum/modules";

/**
 * Flashcards are derived directly from the curriculum (formulas + definitions)
 * so they always stay in sync with lesson content, plus a small set of
 * hand-curated cards for things that don't map 1:1 to a skill (case types,
 * sizing assumptions).
 */
function deriveFlashcards(): FlashcardContent[] {
  const cards: FlashcardContent[] = [];

  for (const skill of ALL_SKILLS) {
    const moduleName = MODULE_BY_ID.get(skill.moduleId)?.name ?? skill.moduleId;

    if (skill.lesson.formula) {
      cards.push({
        id: `fc-formula-${skill.id}`,
        category: `${moduleName} — Formula`,
        front: `Formula: ${skill.name}`,
        back: skill.lesson.formula,
      });
    }

    cards.push({
      id: `fc-def-${skill.id}`,
      category: `${moduleName} — Definition`,
      front: `What is "${skill.name}"?`,
      back: skill.lesson.whatIsIt,
    });

    if (skill.lesson.commonTrap) {
      cards.push({
        id: `fc-trap-${skill.id}`,
        category: `${moduleName} — Common Trap`,
        front: `Common trap: ${skill.name}`,
        back: skill.lesson.commonTrap,
      });
    }
  }

  return cards;
}

const CASE_TYPE_CARDS: FlashcardContent[] = [
  { id: "fc-case-profitability", category: "Case Types", front: "Profitability case", back: "Diagnoses why profit rose or fell by splitting into Revenue (Price × Volume) and Cost (Fixed + Variable) drivers, then segmenting further." },
  { id: "fc-case-sizing", category: "Case Types", front: "Market sizing case", back: "Estimates the size of a market using top-down (population → filters) or bottom-up (unit economics × count) approaches." },
  { id: "fc-case-growth", category: "Case Types", front: "Growth case", back: "Identifies how a company should grow revenue — current vs. new customers, current vs. new products (the Growth Matrix)." },
  { id: "fc-case-entry", category: "Case Types", front: "Market entry case", back: "Answers: is the market attractive, can we win, will the economics work, and can we execute." },
  { id: "fc-case-pricing", category: "Case Types", front: "Pricing case", back: "Determines an optimal price using cost-based, competitor-based, and value-based lenses, and the price-volume tradeoff." },
  { id: "fc-case-operations", category: "Case Types", front: "Operations case", back: "Analyzes capacity, throughput, bottlenecks, and yield to improve operational efficiency." },
  { id: "fc-case-ma", category: "Case Types", front: "M&A case", back: "Evaluates a deal's value as Standalone Value + Synergies − Integration Costs − Risk, and assesses strategic fit." },
];

const SIZING_ASSUMPTION_CARDS: FlashcardContent[] = [
  { id: "fc-assume-pop", category: "Market Sizing Assumptions", front: "US population (rounded case assumption)", back: "≈ 340 million" },
  { id: "fc-assume-households", category: "Market Sizing Assumptions", front: "US households (rounded case assumption)", back: "≈ 136 million" },
  { id: "fc-assume-hh-size", category: "Market Sizing Assumptions", front: "Average US household size (rounded case assumption)", back: "≈ 2.5 people" },
  { id: "fc-assume-vehicles", category: "Market Sizing Assumptions", front: "US registered vehicles (rounded case assumption)", back: "≈ 280 million" },
  { id: "fc-assume-weeks", category: "Market Sizing Assumptions", front: "Weeks per year", back: "52 weeks" },
  { id: "fc-assume-days", category: "Market Sizing Assumptions", front: "Days per year", back: "365 days" },
  { id: "fc-assume-workdays", category: "Market Sizing Assumptions", front: "Working days per year (rounded case assumption)", back: "≈ 250 working days" },
  { id: "fc-assume-override", category: "Market Sizing Assumptions", front: "What happens if the interviewer gives you an exact number?", back: "Always use the interviewer's number instead of your rounded assumption — provided data overrides assumptions." },
];

const FRACTION_CARDS: FlashcardContent[] = [
  { id: "fc-frac-half", category: "Fraction-Percent Conversions", front: "1/2", back: "50%" },
  { id: "fc-frac-third", category: "Fraction-Percent Conversions", front: "1/3", back: "≈ 33%" },
  { id: "fc-frac-twothird", category: "Fraction-Percent Conversions", front: "2/3", back: "≈ 67%" },
  { id: "fc-frac-quarter", category: "Fraction-Percent Conversions", front: "1/4", back: "25%" },
  { id: "fc-frac-threequarter", category: "Fraction-Percent Conversions", front: "3/4", back: "75%" },
  { id: "fc-frac-fifth", category: "Fraction-Percent Conversions", front: "1/5", back: "20%" },
  { id: "fc-frac-eighth", category: "Fraction-Percent Conversions", front: "1/8", back: "12.5%" },
  { id: "fc-frac-tenth", category: "Fraction-Percent Conversions", front: "1/10", back: "10%" },
];

export const FLASHCARDS: FlashcardContent[] = [
  ...deriveFlashcards(),
  ...CASE_TYPE_CARDS,
  ...SIZING_ASSUMPTION_CARDS,
  ...FRACTION_CARDS,
];

export const FLASHCARD_BY_ID = new Map(FLASHCARDS.map((c) => [c.id, c]));

export const FLASHCARD_CATEGORIES = Array.from(new Set(FLASHCARDS.map((c) => c.category)));
