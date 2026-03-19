import { getJoinedJobsData } from '../jobs-data-joined';
import type { JobOccupation } from '../jobs-types';
import {
  ALPHA2_TO_ISO3,
  EU_COUNTRY_CODES,
  getRegionType,
} from './registry';
import {
  normalizeAustralia,
  normalizeCanada,
  normalizeEu,
  normalizeGlobal,
  normalizeUk,
} from './normalizers';

import ukData from './uk/uk_data.json';
import caData from './canada/ca_data.json';
import auData from './australia/au_data.json';
import euData from './eu/eu_data.json';
import globalData from './global/global_data.json';

interface GlobalCountryRaw {
  country_name: string;
  iso3: string;
  total_employed_thousands: number;
  avg_exposure: number;
  has_dedicated_dataset: boolean;
  isco_breakdown?: Record<
    string,
    { employment_thousands: number; exposure: number }
  >;
}

const globalByIso3 = new Map<string, GlobalCountryRaw>(
  (globalData as GlobalCountryRaw[]).map((c) => [c.iso3, c]),
);

/** Returns labour data for the given country (ISO 3166-1 alpha-2). */
export function getJobsDataForCountry(countryCode: string): JobOccupation[] {
  const code = countryCode.toLowerCase();
  const region = getRegionType(code);

  switch (region) {
    case 'us':
      return getJoinedJobsData();
    case 'uk':
      return normalizeUk(ukData as Parameters<typeof normalizeUk>[0]);
    case 'canada':
      return normalizeCanada(caData as Parameters<typeof normalizeCanada>[0]);
    case 'australia':
      return normalizeAustralia(
        auData as Parameters<typeof normalizeAustralia>[0],
      );
    case 'eu':
      return normalizeEu(euData as Parameters<typeof normalizeEu>[0], code);
    case 'global': {
      const iso3 = ALPHA2_TO_ISO3[code];
      const country = iso3 ? globalByIso3.get(iso3) : undefined;
      if (!country) return [];
      return normalizeGlobal(country);
    }
    default:
      return [];
  }
}

/** Country codes that have labour data available. */
export function getCountriesWithData(): string[] {
  const dedicated = ['us', 'gb', 'ca', 'au'];
  const eu = Array.from(EU_COUNTRY_CODES);
  const global = Object.keys(ALPHA2_TO_ISO3).filter((alpha2) => {
    const iso3 = ALPHA2_TO_ISO3[alpha2];
    return iso3 && globalByIso3.has(iso3);
  });
  const all = new Set([...dedicated, ...eu, ...global]);
  return Array.from(all).sort();
}
