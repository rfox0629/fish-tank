import { DEFAULT_SCORE_WEIGHTS } from "@/lib/constants";
import { DecisionColor, ScoreWeights } from "@/types/fish-tank";

export function calculateWeightedScore(
  input: {
    pain_score: number;
    market_score: number;
    speed_to_revenue_score: number;
    advantage_score: number;
    complexity_score: number;
    strategic_fit_score: number;
  },
  weights: ScoreWeights = DEFAULT_SCORE_WEIGHTS,
) {
  const weighted =
    input.pain_score * (weights.pain / 100) +
    input.market_score * (weights.market / 100) +
    input.speed_to_revenue_score * (weights.speed_to_revenue / 100) +
    input.advantage_score * (weights.advantage / 100) +
    (100 - input.complexity_score) * (weights.complexity / 100) +
    input.strategic_fit_score * (weights.strategic_fit / 100);

  return Number(weighted.toFixed(2));
}

export function getDecisionColor(score: number): DecisionColor {
  if (score >= 75) {
    return "green";
  }

  if (score >= 50) {
    return "yellow";
  }

  return "red";
}

export function clampScore(value: number) {
  if (Number.isNaN(value)) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round(value)));
}
