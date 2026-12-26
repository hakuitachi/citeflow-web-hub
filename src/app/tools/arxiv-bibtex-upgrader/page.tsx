import type { Metadata } from "next";
import Link from "next/link";
import { RefreshCw, ArrowRight } from "lucide-react";
import { ArxivUpgraderTool } from "@/components/ArxivUpgraderTool";
import { BIBTEX_GUIDES } from "@/data/guides-bibtex";
import { BIBTEX_GUIDES_V2 } from "@/data/guides-bibtex-v2";
import { SITE } from "@/config/site";

const PAGE_URL = `${SITE.url}/tools/arxiv-bibtex-upgrader`;

export const metadata: Metadata = {
  title: "Free Batch arXiv to Published BibTeX Upgrader (CVPR / NeurIPS / ICLR / IEEE) | CiteFlow Tools",
  description:
    "Batch paste arXiv IDs, URLs, or @misc BibTeX entries to automatically find published CVPR, NeurIPS, ICML, ICLR, and IEEE versions via Crossref + OpenAlex and export upgraded BibTeX locally.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Batch arXiv to Published Conference & Journal BibTeX Upgrader",
    description:
      "Replace stale arXiv preprints with verified peer-reviewed CVPR, NeurIPS, ICLR, and IEEE BibTeX entries directly in your browser.",
    url: PAGE_URL,
    type: "website",
  },
};

const FAQS = [
  {
    question: "How does the arXiv BibTeX Upgrader detect published conference and journal versions?",
    answer:
      "Your browser queries OpenAlex directly using the arXiv DOI (10.48550/arXiv.<id>) to check published conference/journal locations, then cross-verifies against Crossref to retrieve official publisher DOIs, volume numbers, and page ranges (such as IEEE CVPR proceedings), with a Semantic Scholar fallback for ML venues without Crossref DOIs.",
  },
  {
    question: "Will it preserve my existing Overleaf BibTeX cite keys?",
    answer:
      "Yes. If you paste raw @misc or @article BibTeX entries from your references.bib file, the tool keeps your exact original cite keys (e.g., vaswani2017attention, he2015resnet) so every \\cite{} command in your manuscript continues compiling without edits.",
  },
  {
    question: "What happens if an arXiv paper has not been published at a venue yet?",
    answer:
      "Papers without a peer-reviewed publication record in OpenAlex or Crossref are clearly labeled Still Preprint and formatted as clean @misc entries with eprint and archivePrefix fields preserved.",
  },
  {
    question: "Why do IEEE, ACM, and NeurIPS reviewers ask authors to replace arXiv citations?",
    answer:
      "Citing an outdated arXiv preprint when a peer-reviewed CVPR, NeurIPS, ICML, ICLR, or IEEE Transactions version exists is a common reviewer complaint. Published versions carry authoritative page numbers, DOIs, and post-review corrections.",
  },
];

export default function ArxivBibtexUpgraderPage() {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CiteFlow Batch arXiv to Published BibTeX Upgrader",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: metadata.description,
    url: PAGE_URL,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const relatedGuides = [...BIBTEX_GUIDES_V2, ...BIBTEX_GUIDES]
    .filter((g) => /arxiv|bibtex|crossref|overleaf|doi/i.test(g.slug + " " + g.title))
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cite-600/25 bg-cite-50 px-3 py-1 text-xs font-semibold text-cite-800">
          <RefreshCw className="h-3.5 w-3.5" />
          100% Browser-Local · Live OpenAlex + Crossref Lookup
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Batch arXiv to Published BibTeX Upgrader
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Paste arXiv IDs, URLs, or <span className="font-mono text-sm text-slate-800">@misc</span>{" "}
          BibTeX entries. Automatically find peer-reviewed CVPR, NeurIPS, ICML, ICLR, and IEEE
          editions with official DOIs and export clean{" "}
          <span className="font-mono text-sm text-slate-800">upgraded.bib</span>—zero backend.
        </p>
      </div>

      <div className="mt-8">
        <ArxivUpgraderTool />
      </div>

      {/* FAQ Section */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Guides */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Related arXiv &amp; BibTeX Citation Guides
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-cite-700 hover:underline"
          >
            All 40 Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-cite-600/50 hover:shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-cite-700">
                {g.shortTitle}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-600">
                {g.metaDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
