import { ALL_GUIDES } from "@/data/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { Table2, ArrowRight } from "lucide-react";
import { CsvToLatexTool } from "@/components/CsvToLatexTool";
import { TEXCLIP_GUIDES } from "@/data/guides-texclip";
import { TEXCLIP_GUIDES_V2 } from "@/data/guides-texclip-v2";
import { SITE } from "@/config/site";
import { breadcrumbSchema, extensionSoftwareSchema, organizationSchema } from "@/lib/schema";
import { LanguageOffer } from "@/components/LanguageOffer";

const PAGE_URL = `${SITE.url}/tools/csv-to-latex-booktabs`;

export const metadata: Metadata = {
  title: "Free CSV, Excel & Markdown to LaTeX Booktabs + siunitx Table Generator | CiteFlow Tools",
  description:
    "Convert CSV, Excel/Sheets TSV, or Markdown tables into publication-grade NeurIPS, IEEE, and ICML LaTeX booktabs + siunitx code with per-column auto-bold best values—100% locally in your browser.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      en: `${SITE.url}/tools/csv-to-latex-booktabs`,
      "zh-CN": `${SITE.url}/zh/tools/csv-to-latex-booktabs`,
    },
  },
  openGraph: {
    title: "CSV / Excel / Markdown to LaTeX Booktabs + siunitx Generator",
    description:
      "Generate NeurIPS, IEEE, and ICML booktabs tables with automatic per-column best-value bolding and siunitx decimal alignment in your browser.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/og/csv-to-latex-booktabs.png",
        width: 1200,
        height: 630,
        alt: "CSV to LaTeX booktabs table generator",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV / Excel / Markdown to LaTeX Booktabs + siunitx Generator",
    images: ["/og/csv-to-latex-booktabs.png"],
  },
};

const FAQS = [
  {
    question: "How does auto-bolding best values work with siunitx S-columns?",
    answer:
      "When siunitx is enabled, numeric columns use S[table-format=...] for exact decimal alignment. Best values emit \\bfseries with \\sisetup{detect-weight,mode=text} so bold digits stay aligned without breaking column widths, while cells containing ± uncertainty automatically fall back to clean \\textbf{} formatting.",
  },
  {
    question: "Can I paste directly from Microsoft Excel, Google Sheets, or ChatGPT Markdown?",
    answer:
      "Yes. The parser auto-detects comma-separated CSV (including quoted strings), tab-separated TSV copied straight from Excel or Google Sheets, and pipe-delimited Markdown tables from ChatGPT or Claude, stripping existing **bold** syntax before recalculating column rankings.",
  },
  {
    question: "Does this LaTeX table generator upload my experimental results to a server?",
    answer:
      "No. Every parsing, ranking, and LaTeX formatting step runs 100% client-side in your browser tab. Unpublished benchmark numbers never leave your device.",
  },
  {
    question: "What LaTeX packages do I need for NeurIPS or IEEE booktabs tables?",
    answer:
      "Add \\usepackage{booktabs} to your preamble for \\toprule, \\midrule, and \\bottomrule. If you enable siunitx alignment, also include \\usepackage{siunitx}; if you enable resizebox, include \\usepackage{graphicx}.",
  },
];

export default function CsvToLatexBooktabsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      breadcrumbSchema([
        { name: "Home", url: SITE.url },
        { name: "CSV & Markdown to LaTeX Booktabs Generator", url: PAGE_URL },
      ]),
      extensionSoftwareSchema(
        "texclip",
        PAGE_URL,
        "CiteFlow CSV & Markdown to LaTeX Booktabs Generator",
        String(metadata.description || "")
      ),
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  const relatedGuides = [...TEXCLIP_GUIDES_V2, ...TEXCLIP_GUIDES]
    .filter((g) => /table|booktabs|overleaf|latex/i.test(g.slug + " " + g.title))
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <LanguageOffer zhHref="/zh/tools/csv-to-latex-booktabs" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-tex-600/25 bg-tex-50 px-3 py-1 text-xs font-semibold text-tex-800">
          <Table2 className="h-3.5 w-3.5" />
          100% Browser-Local · NeurIPS / IEEE / ICML booktabs + siunitx
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          CSV, Excel &amp; Markdown to LaTeX Booktabs Generator
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Paste benchmark results from CSV, Excel, Google Sheets, or ChatGPT Markdown. Generate
          camera-ready <span className="font-mono text-sm text-slate-800">booktabs</span> +{" "}
          <span className="font-mono text-sm text-slate-800">siunitx</span> LaTeX tables with
          automatic per-column best-value bolding and second-best underlining.
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          If the table is still in Excel, Google Sheets, or a CSV export and you need the Overleaf
          steps around this generator,{" "}
          <Link
            href="/guides/export-excel-csv-tables-to-latex-booktabs-overleaf"
            className="font-semibold text-tex-700 underline decoration-tex-700/30 underline-offset-2 hover:decoration-tex-700"
          >
            convert the Excel or CSV table to LaTeX booktabs for Overleaf
          </Link>
          .
        </p>
      </div>

      <div className="mt-8">
        <CsvToLatexTool />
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
            Related LaTeX Table &amp; Overleaf Guides
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-tex-700 hover:underline"
          >
            All {ALL_GUIDES.length} Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-tex-600/50 hover:shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-tex-700">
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
