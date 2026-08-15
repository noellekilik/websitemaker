import type { Question } from "@/lib/types";

import * as bf from "./businessFundamentals";
import * as seg from "./segmentation";
import * as rg from "./revenueGrowth";
import * as prof from "./profitability";
import * as gs from "./growthStrategy";
import * as me from "./marketEntry";
import * as pr from "./pricing";
import * as mktg from "./marketingEconomics";
import * as ops from "./operations";
import * as ma from "./maInvestment";
import * as ex from "./exhibits";
import * as st from "./structuring";
import * as bs from "./brainstorming";
import * as syn from "./synthesis";
import * as rec from "./recommendations";
import * as ind from "./industryIntuition";
import * as beh from "./behavioral";

/** Every hand-authored (non-generated) question across the curriculum,
 * flattened into one array. Grouped by skillId at lookup time. */
export const ALL_STATIC_QUESTIONS: Question[] = [
  ...bf.bfRevenueCostProfit,
  ...bf.bfMarginTypes,
  ...bf.bfCogsOpexSga,
  ...bf.bfEbitda,
  ...bf.bfCostStructure,
  ...bf.bfBusinessModel,

  ...seg.segDimensions,
  ...seg.segB2bVsB2c,
  ...seg.segMix,
  ...seg.segCustomerProductMix,

  ...rg.rgLevers,
  ...rg.rgUpsellCrossSell,
  ...rg.rgRetentionAcquisition,

  ...prof.profDiagnoseFramework,
  ...prof.profDriverType,
  ...prof.profSegmentationLenses,
  ...prof.profCaseQuestions,

  ...gs.gsAnsoffMatrix,
  ...gs.gsGrowthLevers,
  ...gs.gsCannibalization,

  ...me.meFourQuestions,
  ...me.meEntryModes,
  ...me.meRiskFactors,
  ...me.meBuildVsBuy,

  ...pr.prStrategies,
  ...pr.prFloorCeiling,
  ...pr.prElasticity,
  ...pr.prSegmentPricing,

  ...mktg.mktgFunnelMetrics,
  ...mktg.mktgIncrementality,
  ...mktg.mktgChannelDecision,

  ...ops.opsVocab,
  ...ops.opsServiceLevels,

  ...ma.maSynergyTypes,
  ...ma.maDiligence,

  ...ex.exFourStepMethod,
  ...ex.exTableInterpretation,
  ...ex.exChartInterpretation,
  ...ex.exTrendIdentification,

  ...st.stMece,
  ...st.stIssueTree,
  ...st.stHypothesis,
  ...st.stPrioritization,

  ...bs.bsCategoryFirst,
  ...bs.bsStrongVsWeak,
  ...bs.bsIdeaGeneration,

  ...syn.synSoWhat,
  ...syn.synObservationImplication,
  ...syn.synUpdatedHypothesis,

  ...rec.recAnswerFirst,
  ...rec.recImproveWeak,
  ...rec.recSelectBest,

  ...ind.indRetail,
  ...ind.indRestaurants,
  ...ind.indAirlines,
  ...ind.indSaas,
  ...ind.indHealthcare,
  ...ind.indManufacturing,
  ...ind.indBanking,
  ...ind.indEcommerce,
  ...ind.indCpg,
  ...ind.indPrivateEquity,

  ...beh.behStarMethod,
  ...beh.behPrompts,
];

let questionsBySkill: Record<string, Question[]> | null = null;

export function getStaticQuestionsForSkill(skillId: string): Question[] {
  if (!questionsBySkill) {
    questionsBySkill = {};
    for (const q of ALL_STATIC_QUESTIONS) {
      (questionsBySkill[q.skillId] ??= []).push(q);
    }
  }
  return questionsBySkill[skillId] ?? [];
}

export { BRAINSTORM_PROMPTS } from "./brainstorming";
export { BEHAVIORAL_PROMPTS } from "./behavioral";
