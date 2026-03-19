/**
 * Country-to-region mapping for labour data.
 * - Dedicated: us, gb, ca, au → full occupation-level data
 * - EU: European countries → eu_data.json with country_jobs filter
 * - Global: all others → global_data.json (ISCO breakdown)
 */

/** Eurostat uses EL for Greece; our selector uses gr */
export const EU_COUNTRY_CODE_MAP: Record<string, string> = {
  gr: 'EL',
};

/** EU countries present in eu_data.json country_jobs (alpha-2) */
export const EU_COUNTRY_CODES = new Set([
  'at', 'be', 'bg', 'cy', 'cz', 'de', 'dk', 'ee', 'gr', 'es', 'fi', 'fr', 'hr',
  'hu', 'ie', 'it', 'lt', 'lu', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'se', 'si',
  'sk', 'no', 'ch',
]);

/** Alpha-2 (lowercase) → ISO3 for global_data.json lookup */
export const ALPHA2_TO_ISO3: Record<string, string> = {
  af: 'AFG', al: 'ALB', dz: 'DZA', ad: 'AND', ao: 'AGO', ag: 'ATG', ar: 'ARG',
  am: 'ARM', au: 'AUS', at: 'AUT', az: 'AZE', bs: 'BHS', bh: 'BHR', bd: 'BGD',
  bb: 'BRB', by: 'BLR', be: 'BEL', bz: 'BLZ', bj: 'BEN', bt: 'BTN', bo: 'BOL',
  ba: 'BIH', bw: 'BWA', br: 'BRA', bn: 'BRN', bg: 'BGR', bf: 'BFA', bi: 'BDI',
  kh: 'KHM', cm: 'CMR', ca: 'CAN', cv: 'CPV', cf: 'CAF', td: 'TCD', cl: 'CHL',
  cn: 'CHN', co: 'COL', km: 'COM', cg: 'COG', cd: 'COD', cr: 'CRI', ci: 'CIV',
  hr: 'HRV', cu: 'CUB', cy: 'CYP', cz: 'CZE', dk: 'DNK', dj: 'DJI', dm: 'DMA',
  do: 'DOM', ec: 'ECU', eg: 'EGY', sv: 'SLV', gq: 'GNQ', er: 'ERI', ee: 'EST',
  sz: 'SWZ', et: 'ETH', fj: 'FJI', fi: 'FIN', fr: 'FRA', ga: 'GAB', gm: 'GMB',
  ge: 'GEO', de: 'DEU', gh: 'GHA', gr: 'GRC', gd: 'GRD', gt: 'GTM', gn: 'GIN',
  gw: 'GNB', gy: 'GUY', ht: 'HTI', hn: 'HND', hk: 'HKG', hu: 'HUN', is: 'ISL',
  in: 'IND', id: 'IDN', ir: 'IRN', iq: 'IRQ', ie: 'IRL', il: 'ISR', it: 'ITA',
  jm: 'JAM', jp: 'JPN', jo: 'JOR', kz: 'KAZ', ke: 'KEN', ki: 'KIR', kp: 'PRK',
  kr: 'KOR', kw: 'KWT', kg: 'KGZ', la: 'LAO', lv: 'LVA', lb: 'LBN', ls: 'LSO',
  lr: 'LBR', ly: 'LBY', li: 'LIE', lt: 'LTU', lu: 'LUX', mk: 'MKD', mg: 'MDG',
  mw: 'MWI', my: 'MYS', mv: 'MDV', ml: 'MLI', mt: 'MLT', mh: 'MHL', mr: 'MRT',
  mu: 'MUS', mx: 'MEX', fm: 'FSM', md: 'MDA', mc: 'MCO', mn: 'MNG', me: 'MNE',
  ma: 'MAR', mz: 'MOZ', mm: 'MMR', na: 'NAM', nr: 'NRU', np: 'NPL', nl: 'NLD',
  nz: 'NZL', ni: 'NIC', ne: 'NER', ng: 'NGA', no: 'NOR', om: 'OMN', pk: 'PAK',
  pw: 'PLW', ps: 'PSE', pa: 'PAN', pg: 'PNG', py: 'PRY', pe: 'PER', ph: 'PHL',
  pl: 'POL', pt: 'PRT', qa: 'QAT', ro: 'ROU', ru: 'RUS', rw: 'RWA', kn: 'KNA',
  lc: 'LCA', vc: 'VCT', ws: 'WSM', sm: 'SMR', st: 'STP', sa: 'SAU', sn: 'SEN',
  rs: 'SRB', sc: 'SYC', sl: 'SLE', sg: 'SGP', sk: 'SVK', si: 'SVN', sb: 'SLB',
  so: 'SOM', za: 'ZAF', ss: 'SSD', es: 'ESP', lk: 'LKA', sd: 'SDN', sr: 'SUR',
  se: 'SWE', ch: 'CHE', sy: 'SYR', tw: 'TWN', tj: 'TJK', tz: 'TZA', th: 'THA',
  tl: 'TLS', tg: 'TGO', to: 'TON', tt: 'TTO', tn: 'TUN', tr: 'TUR', tm: 'TKM',
  tv: 'TUV', ug: 'UGA', ua: 'UKR', ae: 'ARE', gb: 'GBR', us: 'USA', uy: 'URY',
  uz: 'UZB', vu: 'VUT', ve: 'VEN', vn: 'VNM', ye: 'YEM', zm: 'ZMB', zw: 'ZWE',
  xk: 'XKX', va: 'VAT', aq: 'ATA',
};

export type RegionType = 'us' | 'uk' | 'canada' | 'australia' | 'eu' | 'global';

export function getRegionType(countryCode: string): RegionType {
  const code = countryCode.toLowerCase();
  if (code === 'us') return 'us';
  if (code === 'gb') return 'uk';
  if (code === 'ca') return 'canada';
  if (code === 'au') return 'australia';
  if (EU_COUNTRY_CODES.has(code)) return 'eu';
  return 'global';
}
