import type { QuestionGenerator } from "@/lib/types";
import * as percent from "./percent";
import * as mentalMath from "./mentalMath";
import * as caseMath from "./caseMath";
import * as marketSizing from "./marketSizing";
import * as pricing from "./pricing";
import * as marketingEconomics from "./marketingEconomics";
import * as operations from "./operations";
import * as maInvestment from "./maInvestment";

/** Central lookup: skillId -> parameterized question generator.
 * Every math-heavy skill in the curriculum gets an (effectively) unlimited
 * supply of fresh questions from these generator functions. */
export const GENERATORS: Record<string, QuestionGenerator> = {
  "mm-percent-of-number": percent.percentOfNumber,
  "mm-percent-increase": percent.percentIncrease,
  "mm-percent-decrease": percent.percentDecrease,
  "mm-percent-points-vs-change": percent.percentPointsVsChange,
  "mm-fraction-to-percent": percent.fractionToPercent,
  "mm-percent-to-fraction": percent.percentToFraction,
  "mm-key-fractions": mentalMath.keyFractions,
  "mm-decimals": mentalMath.decimals,
  "mm-ratios": mentalMath.ratios,
  "mm-proportions": mentalMath.proportions,
  "mm-unit-rates": mentalMath.unitRates,
  "mm-mental-multiplication": mentalMath.mentalMultiplication,
  "mm-mental-division": mentalMath.mentalDivision,
  "mm-rounding": mentalMath.rounding,
  "mm-estimation": mentalMath.estimation,
  "mm-business-notation": mentalMath.businessNotation,

  "cm-profit-formula": caseMath.profitFormula,
  "cm-revenue-formula": caseMath.revenueFormula,
  "cm-market-share": caseMath.marketShareGen,
  "cm-margin": caseMath.marginGen,
  "cm-growth-rate": caseMath.growthGen,
  "cm-contribution-per-unit": caseMath.contributionPerUnitGen,
  "cm-contribution-margin-pct": caseMath.contributionMarginPctGen,
  "cm-breakeven-units": caseMath.breakEvenGen,
  "cm-utilization": caseMath.utilizationGen,
  "cm-payback": caseMath.paybackGen,
  "cm-retention-churn": caseMath.retentionGen,
  "cm-yield": caseMath.yieldGen,
  "cm-weighted-average": caseMath.weightedAverageGen,
  "cm-revenue-per-customer": caseMath.revenuePerCustomerGen,
  "cm-cost-per-customer": caseMath.costPerCustomerGen,
  "cm-revenue-per-store": caseMath.revenuePerStoreGen,
  "cm-profit-per-location": caseMath.profitPerLocationGen,
  "cm-price-volume-mix": caseMath.priceVolumeMixGen,

  "ms-top-down": marketSizing.topDownSizing,
  "ms-bottom-up": marketSizing.bottomUpSizing,
  "ms-population-based": marketSizing.populationBasedSizing,
  "ms-household-based": marketSizing.householdBasedSizing,
  "ms-customer-based": marketSizing.customerBasedSizing,
  "ms-store-based": marketSizing.storeBasedSizing,
  "ms-capacity-based": marketSizing.capacityBasedSizing,
  "ms-assumption-building": marketSizing.assumptionRecall,
  "ms-sanity-checking": marketSizing.sanityChecking,
  "ms-triangulation": marketSizing.triangulation,

  "pr-pricing-profit-calc": pricing.pricingProfitGen,
  "pr-price-change-impact": pricing.priceChangeImpactGen,

  "mktg-cac": marketingEconomics.cacGen,
  "mktg-ltv": marketingEconomics.ltvGen,
  "mktg-ltv-cac-ratio": marketingEconomics.ltvCacRatioGen,
  "mktg-cac-payback": marketingEconomics.cacPaybackGen,

  "ops-bottleneck": operations.bottleneckGen,
  "ops-capacity-vocab": operations.capacityUtilizationConceptGen,

  "ma-value-equation": maInvestment.maValueGen,
};

export function getGenerator(skillId: string): QuestionGenerator | undefined {
  return GENERATORS[skillId];
}
