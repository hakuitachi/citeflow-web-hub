import { ALL_GUIDES } from "@/data/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { FileCode2, ArrowRight } from "lucide-react";
import { AiLatexCleanerTool } from "@/components/AiLatexCleanerTool";
import { TEXCLIP_GUIDES } from "@/data/guides-texclip";
import { EXTENSIONS, SITE } from "@/config/site";
import { breadcrumbSchema, extensionSoftwareSchema, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Free ChatGPT & Claude LaTeX to Word (.docx) & Overleaf Cleaner | CiteFlow Tools",
  description:
    "Fix broken ChatGPT, Claude, and Perplexity LaTeX equations locally in your browser. Live KaTeX preview, Word-ready MathML & .docx download, clean Overleaf .tex, and Obsidian .md.",
  alternates: {
    canonical: `${SITE.url}/tools/ai-latex-word-cleaner`,
  },
  openGraph: {
    title: "Free ChatGPT & Claude LaTeX to Word and Overleaf Cleaner",
    url: `${SITE.url}/tools/ai-latex-word-cleaner`,
    type: "website",
    images: [
      {
        url: "/og/ai-latex-word-cleaner.png",
        width: 1200,
        height: 630,
        alt: "AI LaTeX and Word equation cleaner",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free ChatGPT & Claude LaTeX to Word and Overleaf Cleaner",
    images: ["/og/ai-latex-word-cleaner.png"],
  },
};


const FAQS = [
  {
    question: "How do I paste ChatGPT or Claude equations into Microsoft Word as editable math?",
    answer:
      "Paste the raw AI response into the cleaner to normalize \\( \\) and \\[ \\] delimiters, then export a native .docx file or copy MathML. Word opens the equations as native OMML math objects that remain editable—not blurry screenshots.",
  },
  {
    question: "Does this cleaner also convert Markdown tables into Overleaf LaTeX booktabs?",
    answer:
      "Yes. Pipe-delimited Markdown tables from ChatGPT, Claude, or Perplexity are cleaned alongside equations so you can export publication-ready Overleaf .tex or Obsidian .md files.",
  },
  {
    question: "Are my ChatGPT or Claude research drafts sent to an external server?",
    answer:
      "No. KaTeX rendering, MathML/OMML conversion, and .docx ZIP packaging run 100% locally in your browser using client-side JavaScript.",
  },
  {
    question: "When should I use TeXClip Pro instead of the free web cleaner?",
    answer:
      "Use this free web cleaner for individual copied responses. Upgrade to TeXClip Pro ($15 lifetime) when you want 1-click full-thread export directly inside ChatGPT, Claude, and Perplexity to Word (.docx), Overleaf (.tex), and Obsidian (.md).",
  },
];

export default function AiLatexCleanerPage() {
  const pageUrl = `${SITE.url}/tools/ai-latex-word-cleaner`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      breadcrumbSchema([
        { name: "Home", url: SITE.url },
        { name: "AI LaTeX, Markdown & Word Equation Cleaner", url: pageUrl },
      ]),
      extensionSoftwareSchema(
        "texclip",
        pageUrl,
        "CiteFlow AI LaTeX, Markdown & Word Cleaner",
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
        <p className="mt-3 text-base leading-7 text-slate-600">
          When the chat is a long multi-step derivation,{" "}
          <Link
            href="/guides/batch-export-ai-research-chats-to-latex-manuscript"
            className="font-semibold text-tex-700 underline decoration-tex-700/30 underline-offset-2 hover:decoration-tex-700"
          >
            turn the long AI research conversation into clean LaTeX sections
          </Link>
          . If the comparison table lives in Excel or Google Sheets instead, use the{" "}
          <Link
            href="/tools/csv-to-latex-booktabs"
            className="font-semibold text-tex-700 underline decoration-tex-700/30 underline-offset-2 hover:decoration-tex-700"
          >
            CSV to LaTeX booktabs converter
          </Link>{" "}
          and the walkthrough for{" "}
          <Link
            href="/guides/export-excel-csv-tables-to-latex-booktabs-overleaf"
            className="font-semibold text-tex-700 underline decoration-tex-700/30 underline-offset-2 hover:decoration-tex-700"
          >
            converting Excel and CSV tables to LaTeX booktabs for Overleaf
          </Link>
          .
        </p>
      </div>

      <div className="mt-8">
        <AiLatexCleanerTool />
      </div>

      {/* FAQ Section */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/#pricing" className="text-tex-700 hover:underline">
              Compare Free vs TeXClip Pro
            </Link>
            <a
              href={EXTENSIONS.texclip.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-700 underline underline-offset-2 hover:text-slate-900"
            >
              TeXClip Pro ({EXTENSIONS.texclip.proLifetimePrice})
            </a>
          </div>
        </div>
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
