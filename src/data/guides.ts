import { BIBTEX_GUIDES } from "./guides-bibtex";
import { TEXCLIP_GUIDES } from "./guides-texclip";
import { WAVE3_GROUP_B_GUIDES } from "./guides-wave3-b";
import { NIGHT_PUSH_GUIDES } from "./guides-night-2026-12-26";
import type { GuidePage } from "./guide-types";

export type { GuidePage, GuideStep, GuideFaq } from "./guide-types";

export const ALL_GUIDES: GuidePage[] = [
  ...BIBTEX_GUIDES,
  ...TEXCLIP_GUIDES,
  ...WAVE3_GROUP_B_GUIDES,
  ...NIGHT_PUSH_GUIDES,
];

export function getGuideBySlug(slug: string): GuidePage | undefined {
  return ALL_GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(guide: GuidePage, count = 4): GuidePage[] {
  const sameCategory = ALL_GUIDES.filter(
    (g) => g.category === guide.category && g.slug !== guide.slug
  );
  const otherCategory = ALL_GUIDES.filter((g) => g.category !== guide.category);
  return [...sameCategory.slice(0, count - 1), ...otherCategory.slice(0, 1)];
}
