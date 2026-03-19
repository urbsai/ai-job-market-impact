/** Types for summary_data.json - global AI exposure analysis */

export interface SummaryHeadline {
  countries_covered: number;
  dedicated_datasets: number;
  total_workers_billions: number;
  global_avg_exposure: number;
  occupations_scored: number;
  at_risk_workers_global?: number;
  at_risk_pct_global?: number;
  at_risk_pct_fine_grained?: number;
  supercharged_workers_us?: number;
  at_risk_displacement_us?: number;
  supercharged_occupations?: number;
  at_risk_displacement_occupations?: number;
  avg_complementarity?: number;
}

export interface DedicatedComparisonItem {
  id: string;
  label: string;
  flag: string;
  occupations: number;
  total_workers: number;
  avg_exposure: number;
  median_pay: number | null;
  currency: string | null;
  classification: string;
  source: string;
}

export interface ScatterplotPoint {
  iso3: string;
  name: string;
  population: number;
  avg_exposure: number;
  has_dedicated: boolean;
  avg_exposure_ilostat?: number;
  has_eu_data?: boolean;
}

export interface Top10Country {
  rank: number;
  iso3: string;
  name: string;
  avg_exposure: number;
  workers_millions: number;
  has_dedicated: boolean;
}

export interface ScoreDistributionBucket {
  bucket: number;
  label: string;
  count: number;
}

export interface IscoExposureItem {
  code: string;
  name: string;
  exposure: number;
  archetype: string;
}

export interface AtRiskCountry {
  iso3: string;
  name: string;
  total_workers: number;
  at_risk_workers: number;
  at_risk_pct: number;
  has_dedicated?: boolean;
}

export interface AtStakeData {
  threshold: number;
  threshold_label: string;
  global_estimate: {
    at_risk_workers: number;
    total_workers: number;
    at_risk_pct: number;
    note: string;
  };
  by_dedicated_dataset: Array<{
    id: string;
    label: string;
    flag: string;
    at_risk_workers: number;
    total_workers: number;
    at_risk_pct: number;
  }>;
  top10_by_absolute: AtRiskCountry[];
  top10_by_percentage: AtRiskCountry[];
  top_us_occupations_at_risk?: unknown[];
}

export interface SummaryData {
  headline: SummaryHeadline;
  summary_text: string;
  key_insight: string;
  dedicated_comparison: DedicatedComparisonItem[];
  scatterplot: ScatterplotPoint[];
  top10_most_exposed: Top10Country[];
  top10_least_exposed: Top10Country[];
  score_distribution: ScoreDistributionBucket[];
  isco_exposure_breakdown: IscoExposureItem[];
  at_stake?: AtStakeData;
}
