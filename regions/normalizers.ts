import type { JobOccupation } from '../jobs-types';
import { EU_COUNTRY_CODE_MAP } from './registry';

/** Convert category_name to slug for grouping */
function toCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// --- UK ---
interface UkRaw {
  title: string;
  slug: string;
  soc_code: string;
  category: string;
  category_name: string;
  pay_annual_gbp?: number;
  pay_hourly_gbp?: number;
  jobs?: number;
  exposure?: number;
  exposure_rationale?: string;
  us_equivalent?: string;
}

export function normalizeUk(raw: UkRaw[]): JobOccupation[] {
  return raw.map((r) => ({
    title: r.title,
    slug: r.slug,
    category: r.category || toCategorySlug(r.category_name ?? ''),
    pay: r.pay_annual_gbp ?? null,
    jobs: r.jobs ?? null,
    exposure: r.exposure ?? null,
    exposure_rationale: r.exposure_rationale ?? null,
    currency: 'GBP',
  }));
}

// --- Canada ---
interface CaRaw {
  title: string;
  slug: string;
  noc_code: string;
  category: string;
  category_name: string;
  pay_annual_cad?: number;
  jobs?: number;
  exposure?: number;
  exposure_rationale?: string;
  us_equivalent?: string;
}

export function normalizeCanada(raw: CaRaw[]): JobOccupation[] {
  return raw.map((r) => ({
    title: r.title,
    slug: r.slug,
    category: r.category || toCategorySlug(r.category_name ?? ''),
    pay: r.pay_annual_cad ?? null,
    jobs: r.jobs ?? null,
    exposure: r.exposure ?? null,
    exposure_rationale: r.exposure_rationale ?? null,
    currency: 'CAD',
  }));
}

// --- Australia ---
interface AuRaw {
  title: string;
  slug: string;
  anzsco_code: string;
  category: string;
  category_name: string;
  pay_annual_aud?: number;
  jobs?: number;
  exposure?: number;
  exposure_rationale?: string;
  us_equivalent?: string;
}

export function normalizeAustralia(raw: AuRaw[]): JobOccupation[] {
  return raw.map((r) => ({
    title: r.title,
    slug: r.slug,
    category: r.category || toCategorySlug(r.category_name ?? ''),
    pay: r.pay_annual_aud ?? null,
    jobs: r.jobs ?? null,
    exposure: r.exposure ?? null,
    exposure_rationale: r.exposure_rationale ?? null,
    currency: 'AUD',
  }));
}

// --- EU ---
interface EuRaw {
  title: string;
  slug: string;
  isco_code: string;
  category: string;
  category_name: string;
  jobs_eu27?: number;
  country_jobs?: Record<string, number>;
  exposure?: number;
}

export function normalizeEu(raw: EuRaw[], alpha2CountryCode: string): JobOccupation[] {
  const euCode =
    EU_COUNTRY_CODE_MAP[alpha2CountryCode.toLowerCase()] ??
    alpha2CountryCode.toUpperCase();
  return raw.map((r) => {
    const jobs = r.country_jobs?.[euCode] ?? r.jobs_eu27 ?? 0;
    return {
      title: r.title,
      slug: r.slug,
      category: r.category || toCategorySlug(r.category_name ?? ''),
      pay: null,
      jobs,
      exposure: r.exposure ?? null,
      exposure_rationale: null,
    };
  });
}

// --- Global (ISCO major groups) ---
const ISCO_MAJOR_GROUPS: Record<string, string> = {
  '1': 'Managers',
  '2': 'Professionals',
  '3': 'Technicians and associate professionals',
  '4': 'Clerical support workers',
  '5': 'Service and sales workers',
  '6': 'Skilled agricultural, forestry and fishery workers',
  '7': 'Craft and related trades workers',
  '8': 'Plant and machine operators and assemblers',
  '9': 'Elementary occupations',
};

interface GlobalCountryRaw {
  country_name: string;
  iso3: string;
  total_employed_thousands: number;
  avg_exposure: number;
  has_dedicated_dataset: boolean;
  isco_breakdown?: Record<string, { employment_thousands: number; exposure: number }>;
}

export function normalizeGlobal(countryRaw: GlobalCountryRaw): JobOccupation[] {
  const breakdown = countryRaw.isco_breakdown;
  if (!breakdown || Object.keys(breakdown).length === 0) {
    return [];
  }
  return Object.entries(breakdown).map(([code, data]) => {
    const title = ISCO_MAJOR_GROUPS[code] ?? `ISCO ${code}`;
    const slug = `isco-${code}`;
    const jobs = Math.round(data.employment_thousands * 1000);
    return {
      title,
      slug,
      category: `isco-${code}`,
      pay: null,
      jobs,
      exposure: data.exposure,
      exposure_rationale: null,
    };
  });
}
