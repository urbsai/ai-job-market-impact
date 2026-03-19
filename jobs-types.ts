/** Occupation data from urbsai/jobs-data (BLS + AI exposure scores) */
export interface JobOccupation {
  title: string;
  slug: string;
  category: string;
  pay: number | null;
  jobs: number | null;
  outlook?: number | null;
  outlook_desc?: string;
  education?: string;
  exposure: number | null;
  exposure_rationale: string | null;
  url?: string;
  /** Currency code for pay display (USD, GBP, CAD, AUD) */
  currency?: string;
}
