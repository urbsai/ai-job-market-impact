# AI Job Market Impact Data

Open dataset measuring how exposed different jobs are to AI disruption across 176 countries. Occupations are scored 0–10 based on task-level AI susceptibility.

## Overview

This data builds on **Andrej Karpathy's** scoring of 342 US occupations from the Bureau of Labor Statistics (BLS) Occupational Outlook Handbook. Each occupation was evaluated on data analysis, pattern recognition, language processing, routine decision-making, and other capabilities where AI is advancing rapidly.

From that foundation, scores have been expanded internationally by mapping each country's occupations to their closest US equivalent, inheriting the original exposure score.

### Data Tiers

| Tier | Countries | Granularity | Source |
|------|-----------|-------------|--------|
| **Fine-grained** | US, UK, Canada, Australia | 342–510 occupations | BLS, ONS ASHE, Census, JSA |
| **Medium-grained** | 29 EU/EEA countries | 43 ISCO 2-digit groups | Eurostat LFS |
| **Broad** | 176 countries | 10 ISCO 1-digit groups | ILOSTAT modelled estimates |

### Key Stats

- **~3.5B workers** covered globally
- **~413M** in high-exposure jobs (score 7+)
- Global employment-weighted average exposure: **4.7**

## Data Structure

```
├── methodology.json          # Full methodology and dataset descriptions
├── scores.json               # US occupation exposure scores + rationales
├── jobs-data.json            # US BLS employment & earnings
├── complementarity_scores.json  # AI complementarity (replace vs augment)
├── summary_data.json         # Cross-country summary statistics
├── countries.ts              # Country list with continents
├── iso3-to-coords.ts         # Country centroids for mapping
├── narration_scripts.json    # Narration copy
├── methodology_diagram.html  # Visual methodology overview
├── regions/
│   ├── registry.ts           # Country-to-region mapping
│   ├── normalizers.ts        # Region-specific data normalizers
│   ├── get-jobs-for-country.ts  # Main entry: getJobsDataForCountry(alpha2)
│   ├── us/                   # (US uses jobs-data.json + scores.json)
│   ├── uk/uk_data.json
│   ├── canada/ca_data.json
│   ├── australia/au_data.json
│   ├── eu/eu_data.json
│   └── global/global_data.json
```

## Usage

The TypeScript helpers (`regions/get-jobs-for-country.ts`, `jobs-data-joined.ts`) are provided for programmatic access. The JSON files can be used directly in any language.

**Get labour data for a country (ISO 3166-1 alpha-2):**
```ts
import { getJobsDataForCountry } from './regions/get-jobs-for-country';

const usJobs = getJobsDataForCountry('us');
const ukJobs = getJobsDataForCountry('gb');
const germanJobs = getJobsDataForCountry('de');
```

## Data Sources

- **US**: BLS OOH, OEWS — Andrej Karpathy exposure scores
- **UK**: ONS ASHE 2024
- **Canada**: Statistics Canada 2021 Census, The Dais NOC→O*NET crosswalk
- **Australia**: Jobs and Skills Australia, ABS LFS
- **EU**: Eurostat LFS 2023
- **Global**: ILOSTAT modelled estimates

## License

MIT — see [LICENSE](LICENSE). Underlying statistical data remains subject to original source terms (BLS, ONS, Eurostat, ILO, etc.).
