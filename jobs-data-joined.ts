import jobsData from './jobs-data.json';
import scoresData from './scores.json';
import type { JobOccupation } from './jobs-types';

interface ScoreEntry {
  slug: string;
  title: string;
  exposure: number;
  rationale: string;
}

const scoresBySlug = new Map<string, ScoreEntry>(
  (scoresData as ScoreEntry[]).map((s) => [s.slug, s]),
);

/** Joins jobs-data (BLS) with scores.json (exposure + rationale) by slug. */
export function getJoinedJobsData(): JobOccupation[] {
  return (jobsData as JobOccupation[]).map((job) => {
    const score = scoresBySlug.get(job.slug);
    return {
      ...job,
      exposure: score?.exposure ?? job.exposure,
      exposure_rationale: score?.rationale ?? job.exposure_rationale,
    };
  });
}
