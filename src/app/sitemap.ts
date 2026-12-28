import type { MetadataRoute } from "next";
import { ALL_GUIDES } from "@/data/guides";
import { SITE } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-27");
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${SITE.url}/tools/bibtex-retraction-auditor`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${SITE.url}/tools/bibtex-retraction-auditor`,
          "zh-CN": `${SITE.url}/zh/tools/bibtex-retraction-auditor`,
        },
      },
    },
    {
      url: `${SITE.url}/zh/tools/bibtex-retraction-auditor`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE.url}/tools/bibtex-retraction-auditor`,
          "zh-CN": `${SITE.url}/zh/tools/bibtex-retraction-auditor`,
        },
      },
    },
    {
      url: `${SITE.url}/tools/ai-latex-word-cleaner`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/tools/csv-to-latex-booktabs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${SITE.url}/tools/csv-to-latex-booktabs`,
          "zh-CN": `${SITE.url}/zh/tools/csv-to-latex-booktabs`,
        },
      },
    },
    {
      url: `${SITE.url}/zh/tools/csv-to-latex-booktabs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE.url}/tools/csv-to-latex-booktabs`,
          "zh-CN": `${SITE.url}/zh/tools/csv-to-latex-booktabs`,
        },
      },
    },
    {
      url: `${SITE.url}/tools/arxiv-bibtex-upgrader`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE.url}/guides`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const guideRoutes: MetadataRoute.Sitemap = ALL_GUIDES.map((g) => ({
    url: `${SITE.url}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...guideRoutes];
}
