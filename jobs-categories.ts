import type { Icon } from '@phosphor-icons/react';
import {
  Atom,
  Broom,
  Briefcase,
  Buildings,
  Calculator,
  ChartLineUp,
  Code,
  CookingPot,
  Factory,
  FileText,
  GraduationCap,
  HardHat,
  Heart,
  Microphone,
  MusicNotes,
  Palette,
  Scales,
  Shield,
  ShieldCheck,
  Stethoscope,
  Storefront,
  Tree,
  Truck,
  Users,
  Wrench,
} from '@phosphor-icons/react';
import type { JobOccupation } from './jobs-types';

export const CATEGORY_ICONS: Record<string, Icon> = {
  'architecture-and-engineering': Buildings,
  'arts-and-design': Palette,
  'building-and-grounds-cleaning': Broom,
  'business-and-financial': Briefcase,
  'community-and-social-service': Users,
  'computer-and-information-technology': Code,
  'construction-and-extraction': HardHat,
  'education-training-and-library': GraduationCap,
  'entertainment-and-sports': MusicNotes,
  'farming-fishing-and-forestry': Tree,
  'food-preparation-and-serving': CookingPot,
  healthcare: Stethoscope,
  'installation-maintenance-and-repair': Wrench,
  legal: Scales,
  'life-physical-and-social-science': Atom,
  management: ChartLineUp,
  math: Calculator,
  'media-and-communication': Microphone,
  military: Shield,
  'office-and-administrative-support': FileText,
  'personal-care-and-service': Heart,
  production: Factory,
  'protective-service': ShieldCheck,
  sales: Storefront,
  'transportation-and-material-moving': Truck,
};

export function getUniqueCategories(data: JobOccupation[]): string[] {
  const seen = new Set<string>();
  for (const job of data) {
    seen.add(job.category);
  }
  return Array.from(seen).sort();
}

export function categoryToLabel(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getCategoryIcon(categorySlug: string): Icon {
  return CATEGORY_ICONS[categorySlug] ?? Briefcase;
}
