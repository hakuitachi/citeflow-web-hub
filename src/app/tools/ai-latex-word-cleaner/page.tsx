import { ALL_GUIDES } from "@/data/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { FileCode2, ArrowRight } from "lucide-react";
import { AiLatexCleanerTool } from "@/components/AiLatexCleanerTool";
import { TEXCLIP_GUIDES } from "@/data/guides-texclip";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Free ChatGPT & Claude LaTeX to Word (.docx) & Overleaf Cleaner | CiteFlow Tools",
  description:
    "Fix broken ChatGPT, Claude, and Perplexity LaTeX equations locally in your browser. Live KaTeX preview, Word-ready MathML & .docx download, clean Overleaf .tex, and Obsidian .md.",
  alternates: {
    canonical: `${SITE.url}/tools/ai-latex-word-cleaner`,
  },
};

export default function AiLatexCleanerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CiteFlow AI LaTeX, Markdown & Word Cleaner",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: metadata.description,
    url: `${SITE.url}/tools/ai-latex-word-cleaner`,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-tex-600/25 bg-tex-50 px-3 py-1 text-xs font-semibold text-tex-800">
          <FileCode2 className="h-3.5 w-3.5" />
          100% Client-Side · Zero Cloud Upload · KaTeX + JSZip
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          AI LaTeX, Markdown &amp; Word Equation Cleaner
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Convert raw ChatGPT, Claude, and Perplexity math (<span className="font-mono">\( \)</span>,{" "}
          <span className="font-mono">\[ \]</span>) and Markdown tables into live-rendered
          equations, native Microsoft Word MathML/<span className="font-mono">.docx</span>,
          Overleaf <span className="font-mono">.tex</span>, and Obsidian{" "}
          <span className="font-mono">.md</span>.
        </p>
      </div>

      <div className="mt-8">
        <AiLatexCleanerTool />
      </div>

      {/* Related Guides */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Related AI Chat Export &amp; Word Equation Guides
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-tex-700 hover:underline"
          >
            All {ALL_GUIDES.length} Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEXCLIP_GUIDES.slice(0, 6).map((g) => (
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
