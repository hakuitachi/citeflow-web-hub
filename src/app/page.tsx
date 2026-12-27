import type { Metadata } from "next";
import { ALL_GUIDES } from "@/data/guides";
import { extensionSoftwareSchema, organizationSchema } from "@/lib/schema";
import Link from "next/link";
import {
  ShieldCheck,
  FileCode2,
  ArrowRight,
  Check,
  Lock,
  Zap,
  BookOpen,
  ExternalLink,
  Layers,
  Table2,
  RefreshCw,
} from "lucide-react";
import { EXTENSIONS, SITE } from "@/config/site";
import { BIBTEX_GUIDES } from "@/data/guides-bibtex";
import { TEXCLIP_GUIDES } from "@/data/guides-texclip";
import { ProUpgradeButton } from "@/components/ProUpgradeModal";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE.url,
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      extensionSoftwareSchema("citeguard", `${SITE.url}/tools/bibtex-retraction-auditor`),
      extensionSoftwareSchema("texclip", `${SITE.url}/tools/ai-latex-word-cleaner`),
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-paper px-3 py-1 text-xs font-semibold text-slate-700">
              <Lock className="h-3.5 w-3.5 text-cite-700" />
              100% Browser-Local · Zero Backend · Zero Manuscript Upload
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Precision tools for clean citations &amp; lossless AI math export.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Audit BibTeX bibliographies for retractions and AI-hallucinated DOIs in real time, and
              convert ChatGPT, Claude, or Perplexity LaTeX into native Microsoft Word{" "}
              <span className="font-mono text-base text-slate-800">.docx</span> and Overleaf{" "}
              <span className="font-mono text-base text-slate-800">.tex</span>—all inside your
              browser tab.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/bibtex-retraction-auditor"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cite-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cite-800"
              >
                <ShieldCheck className="h-4 w-4" />
                Launch BibTeX Retraction Auditor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/ai-latex-word-cleaner"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-tex-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-tex-800"
              >
                <FileCode2 className="h-4 w-4" />
                Launch AI LaTeX &amp; Word Cleaner
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mt-12 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Lock className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Strict On-Device Privacy</h2>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">
                  Unpublished equations and manuscripts never touch a third-party conversion server.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Live Crossref + OpenAlex</h2>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">
                  Dual scholarly registry checks detect retractions, 404 DOIs, and published arXiv
                  versions.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Free Web + Pro Extensions</h2>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">
                  Use all 4 web micro-tools free forever, or install CiteGuard &amp; TeXClip for
                  1-click in-page workflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Free Micro-Tools Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Free Browser Micro-Tools
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Four high-precision utilities, zero login required
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-slate-900"
          >
            Browse {ALL_GUIDES.length} troubleshooting guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Card 1: BibTeX Auditor */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cite-600/25 bg-cite-50 px-3 py-1 text-xs font-semibold text-cite-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Powered by CiteGuard Engine
                </span>
                <span className="font-mono text-xs text-slate-400">/tools/bibtex-retraction-auditor</span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                BibTeX &amp; DOI Retraction Auditor
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Paste any <span className="font-mono">.bib</span> bibliography, DOI list, or arXiv
                IDs. Instantly flag retracted papers, AI-hallucinated DOIs, stale arXiv preprints,
                and broken acronym capitalization—then export clean BibTeX in one click.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {[
                  "Dual Crossref updated-by + OpenAlex is_retracted detection",
                  "Catches 404 DOIs and mismatched DOI-to-title hallucinations",
                  "Upgrades arXiv preprints to published journal/conference BibTeX",
                  "Auto-protects {IEEE}, {BERT}, {LLM} title acronyms",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cite-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              <Link
                href="/tools/bibtex-retraction-auditor"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cite-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cite-800"
              >
                Open BibTeX Auditor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={EXTENSIONS.citeguard.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                CiteGuard Extension
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: AI LaTeX Cleaner */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-tex-600/25 bg-tex-50 px-3 py-1 text-xs font-semibold text-tex-800">
                  <FileCode2 className="h-3.5 w-3.5" />
                  Powered by TeXClip Engine
                </span>
                <span className="font-mono text-xs text-slate-400">/tools/ai-latex-word-cleaner</span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                AI LaTeX, Markdown &amp; Word Equation Cleaner
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Paste raw ChatGPT, Claude, or Perplexity output with{" "}
                <span className="font-mono">\( \)</span>, <span className="font-mono">\[ \]</span>,
                and Markdown tables. Get live KaTeX preview, native Word MathML &amp;{" "}
                <span className="font-mono">.docx</span> download, clean Overleaf{" "}
                <span className="font-mono">.tex</span>, and Obsidian{" "}
                <span className="font-mono">.md</span>.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {[
                  "Real-time KaTeX math preview & delimiter normalization",
                  "1-click Word-ready MathML clipboard & local .docx export",
                  "Converts Markdown tables to LaTeX booktabs automatically",
                  "Strips Perplexity [1][2] clutter for Obsidian MathJax",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-tex-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              <Link
                href="/tools/ai-latex-word-cleaner"
                className="inline-flex items-center gap-1.5 rounded-xl bg-tex-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-tex-800"
              >
                Open AI LaTeX Cleaner
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={EXTENSIONS.texclip.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                TeXClip Extension
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: CSV / Markdown to LaTeX Booktabs */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-tex-600/25 bg-tex-50 px-3 py-1 text-xs font-semibold text-tex-800">
                  <Table2 className="h-3.5 w-3.5" />
                  NeurIPS / IEEE / ICML Tables
                </span>
                <span className="font-mono text-xs text-slate-400">/tools/csv-to-latex-booktabs</span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                CSV, Excel &amp; Markdown to LaTeX Booktabs
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Paste CSV, Excel/Sheets TSV, or Markdown benchmark tables. Generate camera-ready{" "}
                <span className="font-mono">booktabs</span> + <span className="font-mono">siunitx</span>{" "}
                LaTeX with per-column auto-bold best values and second-best underlining.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {[
                  "Auto-detects CSV, Excel/Sheets TSV & Markdown pipe tables",
                  "NeurIPS, IEEE two-column (table*), and ICML/ICLR presets",
                  "Per-column Max ↑ / Min ↓ auto-bolding with siunitx alignment",
                  "Live publication preview + 1-click Copy & .tex download",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-tex-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
              <Link
                href="/tools/csv-to-latex-booktabs"
                className="inline-flex items-center gap-1.5 rounded-xl bg-tex-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-tex-800"
              >
                Open Booktabs Generator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={EXTENSIONS.texclip.creemLifetimeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                TeXClip Pro ($15)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: Batch arXiv to Published BibTeX Upgrader */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cite-600/25 bg-cite-50 px-3 py-1 text-xs font-semibold text-cite-800">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Live OpenAlex + Crossref
                </span>
                <span className="font-mono text-xs text-slate-400">/tools/arxiv-bibtex-upgrader</span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                Batch arXiv to Published BibTeX Upgrader
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Paste arXiv IDs, URLs, or <span className="font-mono">@misc</span> entries. Find
                published CVPR, NeurIPS, ICML, ICLR, and IEEE versions with official DOIs and export
                clean <span className="font-mono">upgraded.bib</span> locally.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {[
                  "Batch lookup via live browser-direct OpenAlex + Crossref APIs",
                  "Preserves your Overleaf cite keys & protects title acronyms",
                  "Distinguishes Published Upgrades from Still Preprint entries",
                  "1-click Replace & Copy BibTeX or Download upgraded.bib",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cite-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
              <Link
                href="/tools/arxiv-bibtex-upgrader"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cite-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cite-800"
              >
                Open arXiv Upgrader
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={EXTENSIONS.citeguard.creemLifetimeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                CiteGuard Pro ($15)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Extensions & Transparent Pricing */}
      <section id="pricing" className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Browser Extensions · Transparent Pricing
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Free for daily single checks. One-time Pro license for bulk power.
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-slate-600">
              No bloated monthly SaaS subscriptions required. Activate Pro locally inside your
              browser extension using a Creem License Key.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* CiteGuard Card */}
            <div className="rounded-2xl border border-slate-200 bg-paper p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-cite-700 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    CiteGuard
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">
                    {EXTENSIONS.citeguard.subtitle}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold tracking-tight text-slate-900">
                    $15 <span className="text-xs font-medium text-slate-500">lifetime</span>
                  </div>
                  <div className="text-xs font-medium text-slate-500">or $29/year annual</div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                <strong className="font-semibold text-slate-900">Free tier:</strong>{" "}
                {EXTENSIONS.citeguard.freeTier}. Upgrade to Pro for unlimited bulk Overleaf &amp;
                Scholar auditing:
              </p>

              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {EXTENSIONS.citeguard.proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cite-700" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <ProUpgradeButton
                  extensionKey="citeguard"
                  plan="lifetime"
                  label="CiteGuard Pro — $15 Lifetime"
                  className="inline-flex items-center justify-center rounded-xl bg-cite-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cite-800"
                />
                <ProUpgradeButton
                  extensionKey="citeguard"
                  plan="annual"
                  label="$29/yr Plan"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                />
                <a
                  href={EXTENSIONS.citeguard.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* TeXClip Card */}
            <div className="rounded-2xl border border-slate-200 bg-paper p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-tex-700 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    TeXClip
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">
                    {EXTENSIONS.texclip.subtitle}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold tracking-tight text-slate-900">
                    $15 <span className="text-xs font-medium text-slate-500">lifetime</span>
                  </div>
                  <div className="text-xs font-medium text-slate-500">one-time license key</div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                <strong className="font-semibold text-slate-900">Free tier:</strong>{" "}
                {EXTENSIONS.texclip.freeTier}. Upgrade to Pro for 1-click full-thread native Word{" "}
                <span className="font-mono">.docx</span> &amp; <span className="font-mono">.tex</span>{" "}
                export:
              </p>

              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {EXTENSIONS.texclip.proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-tex-700" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <ProUpgradeButton
                  extensionKey="texclip"
                  plan="lifetime"
                  label="TeXClip Pro — $15 Lifetime"
                  className="inline-flex items-center justify-center rounded-xl bg-tex-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-tex-800"
                />
                <a
                  href={EXTENSIONS.texclip.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Install Free on GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 40 High-Intent AEO Question Guides Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <BookOpen className="h-3.5 w-3.5" />
              {ALL_GUIDES.length} High-Intent Technical Guides
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Direct answers to the most painful citation &amp; LaTeX errors
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              If the numbers are still in a spreadsheet, start with the{" "}
              <Link href="/tools/csv-to-latex-booktabs" className="font-semibold text-slate-900 underline underline-offset-2">
                CSV to LaTeX booktabs converter
              </Link>
              , then follow{" "}
              <Link href="/guides/export-excel-csv-tables-to-latex-booktabs-overleaf" className="font-semibold text-slate-900 underline underline-offset-2">
                how to convert Excel and Google Sheets tables to LaTeX booktabs for Overleaf
              </Link>
              . For a long derivation copied out of a chat, see{" "}
              <Link href="/guides/batch-export-ai-research-chats-to-latex-manuscript" className="font-semibold text-slate-900 underline underline-offset-2">
                how to turn long AI research conversations into clean LaTeX sections
              </Link>
              .
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:underline"
          >
            View all {ALL_GUIDES.length} guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cite-800">
              <ShieldCheck className="h-4 w-4" />
              BibTeX, DOI &amp; Retraction Integrity (20)
            </h3>
            <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {BIBTEX_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-cite-50/60 hover:text-cite-800"
                  >
                    <span>{g.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-tex-800">
              <FileCode2 className="h-4 w-4" />
              ChatGPT / Claude / Perplexity → Word &amp; LaTeX (20)
            </h3>
            <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {TEXCLIP_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-tex-50/60 hover:text-tex-800"
                  >
                    <span>{g.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
