import { ALL_GUIDES } from "@/data/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileCode2, ArrowRight } from "lucide-react";
const BIBTEX_GUIDES = ALL_GUIDES.filter((g) => g.category === "citeguard");
const TEXCLIP_GUIDES = ALL_GUIDES.filter((g) => g.category === "texclip");
import { EXTENSIONS, SITE } from "@/config/site";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${ALL_GUIDES.length} BibTeX, DOI Retraction & AI LaTeX/Word Export Guides | CiteFlow Tools`,
  description:
    "Step-by-step technical guides for checking retracted BibTeX references, detecting hallucinated DOIs, upgrading arXiv citations, and fixing ChatGPT/Claude LaTeX equations in Microsoft Word.",
  alternates: {
    canonical: `${SITE.url}/guides`,
  },
};

export default function GuidesIndexPage() {
  const pageUrl = `${SITE.url}/guides`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      breadcrumbSchema([
        { name: "Home", url: SITE.url },
        { name: "Guides", url: pageUrl },
      ]),
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${ALL_GUIDES.length} BibTeX, DOI Retraction & AI LaTeX/Word Export Guides`,
        description: metadata.description,
        isPartOf: { "@id": `${SITE.url}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: ALL_GUIDES.length,
          itemListElement: ALL_GUIDES.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: g.title,
            url: `${SITE.url}/guides/${g.slug}`,
          })),
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Knowledge Base · {ALL_GUIDES.length} Technical Guides
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          BibTeX Integrity &amp; AI Math Export Playbooks
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Concise, verified answers to the most common academic bibliography and AI-to-Word /
          Overleaf formatting problems—each paired with a free browser-local tool.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/tools/bibtex-retraction-auditor"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cite-700 px-4 py-2 text-xs font-semibold text-white hover:bg-cite-800"
          >
            Free BibTeX Auditor <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/tools/ai-latex-word-cleaner"
            className="inline-flex items-center gap-1.5 rounded-xl bg-tex-700 px-4 py-2 text-xs font-semibold text-white hover:bg-tex-800"
          >
            Free AI LaTeX Cleaner <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={EXTENSIONS.citeguard.creemLifetimeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            CiteGuard Pro ({EXTENSIONS.citeguard.proLifetimePrice})
          </a>
          <a
            href={EXTENSIONS.texclip.creemLifetimeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            TeXClip Pro ({EXTENSIONS.texclip.proLifetimePrice})
          </a>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Compare Free vs Pro
          </Link>
        </div>
      </div>

      <section className="mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <ShieldCheck className="h-5 w-5 text-cite-700" />
          <h2 className="text-lg font-bold text-slate-900">
            BibTeX, DOI &amp; Retraction Auditing ({BIBTEX_GUIDES.length} Guides — CiteGuard)
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {BIBTEX_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-cite-600/50 hover:shadow-sm"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-cite-700">
                  {g.readTime}
                </span>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-slate-900 group-hover:text-cite-700">
                  {g.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">{g.metaDescription}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cite-700">
                Read guide <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <FileCode2 className="h-5 w-5 text-tex-700" />
          <h2 className="text-lg font-bold text-slate-900">
            AI Chat to Word, LaTeX &amp; Obsidian Export ({TEXCLIP_GUIDES.length} Guides — TeXClip)
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {TEXCLIP_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-tex-600/50 hover:shadow-sm"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-tex-700">
                  {g.readTime}
                </span>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-slate-900 group-hover:text-tex-700">
                  {g.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">{g.metaDescription}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-tex-700">
                Read guide <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
