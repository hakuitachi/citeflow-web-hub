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

const SLUG_STOPWORDS = new Set([
  "how",
  "to",
  "for",
  "and",
  "the",
  "in",
  "of",
  "on",
  "with",
  "your",
  "from",
  "without",
  "before",
  "into",
  "fix",
  "guide",
]);

function slugTokens(slug: string): Set<string> {
  return new Set(
    slug
      .split("-")
      .filter((t) => t.length >= 3 && !SLUG_STOPWORDS.has(t))
  );
}

export function getRelatedGuides(guide: GuidePage, count = 4): GuidePage[] {
  const sameCategoryAll = ALL_GUIDES.filter((g) => g.category === guide.category);
  const otherCategory = ALL_GUIDES.filter((g) => g.category !== guide.category);
  const idx = sameCategoryAll.findIndex((g) => g.slug === guide.slug);
  const n = sameCategoryAll.length;

  const picked: GuidePage[] = [];
  const seen = new Set<string>([guide.slug]);
  const add = (g: GuidePage | undefined) => {
    if (!g || seen.has(g.slug)) return;
    seen.add(g.slug);
    picked.push(g);
  };

  // 1) Deterministic cyclic neighbors in the same category so every guide receives incoming links
  if (idx >= 0 && n > 1) {
    add(sameCategoryAll[(idx + 1) % n]);
    add(sameCategoryAll[(idx + 2) % n]);
  }

  // 2) Highest topical overlap (same toolPath + shared slug tokens) among remaining same-category guides
  const baseTokens = slugTokens(guide.slug);
  const sameTargetCount = Math.max(1, count - 1);
  if (picked.length < sameTargetCount) {
    const scored = sameCategoryAll
      .filter((g) => !seen.has(g.slug))
      .map((g, pos) => {
        const gt = slugTokens(g.slug);
        let overlap = 0;
        for (const t of baseTokens) if (gt.has(t)) overlap++;
        const toolBonus = g.toolPath === guide.toolPath ? 2 : 0;
        return { g, score: overlap + toolBonus, pos };
      })
      .sort((a, b) => b.score - a.score || a.pos - b.pos);

    for (const item of scored) {
      if (picked.length >= sameTargetCount) break;
      add(item.g);
    }
  }

  // 3) Rotating cross-category guide for balanced site-wide discovery
  if (picked.length < count && otherCategory.length > 0) {
    const crossIdx = (idx >= 0 ? idx : 0) % otherCategory.length;
    add(otherCategory[crossIdx]);
  }

  return picked.slice(0, count);
}
