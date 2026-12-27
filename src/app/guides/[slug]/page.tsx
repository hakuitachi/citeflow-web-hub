import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  FileCode2,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { ALL_GUIDES, getGuideBySlug, getRelatedGuides } from "@/data/guides";

import { breadcrumbSchema, extensionSoftwareSchema, organizationSchema } from "@/lib/schema";

const CUSTOM_COMPARISON_SLUGS = new Set([
  "check-bibtex-retracted-before-ieee-submission",
  "find-remove-retracted-references-overleaf-before-peer-review",
  "batch-export-ai-research-chats-to-latex-manuscript",
]);

const GUIDE_LINK = /\[([^\]]+)\]\((\/(?:guides|tools)\/[a-z0-9-]+)\)/g;

function plainGuideText(text: string): string {
  return text.replace(GUIDE_LINK, "$1");
}

function GuideText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const match of text.matchAll(GUIDE_LINK)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    nodes.push(
      <Link
        key={`${match[2]}-${i++}`}
        href={match[2]}
        className="font-medium text-slate-900 underline underline-offset-2"
      >
        {match[1]}
      </Link>
    );
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
import { ECOSYSTEM_TOOLS, EXTENSIONS, SITE } from "@/config/site";
import { ProUpgradeButton } from "@/components/ProUpgradeModal";

export function generateStaticParams() {
  return ALL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  const url = `${SITE.url}/guides/${guide.slug}`;
  return {
    title: `${guide.title} | ${SITE.name}`,
    description: guide.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.metaDescription,
      url,
      images: [
        {
          url: "/og/citeflow-default.png",
          width: 1200,
          height: 630,
          alt: "CiteFlow Tools — citation checks and LaTeX cleanup in the browser",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.metaDescription,
      images: ["/og/citeflow-default.png"],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const isCite = guide.category === "citeguard";
  const ext = EXTENSIONS[guide.extensionKey];
  const related = getRelatedGuides(guide, 4);
  const pageUrl = `${SITE.url}/guides/${guide.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      breadcrumbSchema([
        { name: "Home", url: SITE.url },
        { name: "Guides", url: `${SITE.url}/guides` },
        { name: guide.shortTitle, url: pageUrl },
      ]),
      {
        "@type": "TechArticle",
        headline: guide.title,
        description: guide.metaDescription,
        dateModified: guide.updatedAt,
        mainEntityOfPage: pageUrl,
        author: { "@id": `${SITE.url}/#organization` },
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: plainGuideText(faq.answer),
          },
        })),
      },
      {
        "@type": "HowTo",
        name: guide.title,
        description: guide.metaDescription,
        step: guide.steps.map((step, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: step.title,
          text: plainGuideText(step.detail),
        })),
      },
      extensionSoftwareSchema(guide.extensionKey, `${SITE.url}${guide.toolPath}`),
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/guides" className="hover:text-slate-900">
          Guides
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-700">{guide.shortTitle}</span>
      </nav>

      {/* Header */}
      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-semibold ${
              isCite
                ? "border-cite-600/25 bg-cite-50 text-cite-800"
                : "border-tex-600/25 bg-tex-50 text-tex-800"
            }`}
          >
            {isCite ? <ShieldCheck className="h-3.5 w-3.5" /> : <FileCode2 className="h-3.5 w-3.5" />}
            {isCite ? "BibTeX & Citation Integrity" : "AI Chat → Word & LaTeX"}
          </span>
          <span className="text-slate-500">{guide.readTime}</span>
          <span className="text-slate-300">·</span>
          <time dateTime={guide.updatedAt} className="text-slate-500">
            Updated {guide.updatedAt}
          </time>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
          {guide.title}
        </h1>
      </header>

      {guide.slug === "export-excel-csv-tables-to-latex-booktabs-overleaf" ? (
        <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <img
            src="/demo/csv-booktabs-demo.gif"
            alt="Animated demo of the CiteFlow CSV to LaTeX booktabs tool: a CSV table is pasted, converted, and exported as booktabs LaTeX."
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-full"
          />
        </figure>
      ) : null}

      {/* Direct AEO Answer Box */}
      <section
        aria-label="Direct answer"
        className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
          isCite
            ? "border-cite-600/25 bg-cite-50/70"
            : "border-tex-600/25 bg-tex-50/70"
        }`}
      >
        <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Direct Answer
        </div>
        <p className="mt-2 text-base leading-7 text-slate-800"><GuideText text={guide.directAnswer} /></p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link
            href={guide.toolPath}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm ${
              isCite ? "bg-cite-700 hover:bg-cite-800" : "bg-tex-700 hover:bg-tex-800"
            }`}
          >
            {guide.toolLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Step-by-Step Fix */}
      <section className="mt-10">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Step-by-Step Fix</h2>
        <ol className="mt-5 space-y-4">
          {guide.steps.map((step, idx) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  isCite ? "bg-cite-700" : "bg-tex-700"
                }`}
              >
                {idx + 1}
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600"><GuideText text={step.detail} /></p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Before / After Snippet */}
      <section className="mt-10">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Before &amp; After Example</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-rose-700">{guide.beforeLabel}</div>
            <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs leading-6 text-slate-100">
              <code>{guide.beforeSnippet}</code>
            </pre>
          </div>
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-emerald-700">{guide.afterLabel}</div>
            <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs leading-6 text-emerald-200">
              <code>{guide.afterSnippet}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Extension CTA */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <CheckCircle2 className={`h-4 w-4 ${isCite ? "text-cite-700" : "text-tex-700"}`} />
              Automate this in your browser
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {ext.name} — {ext.subtitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {ext.freeTier}. Pro is{" "}
              <strong className="text-slate-900">
                {guide.extensionKey === "citeguard" ? "$15 lifetime / $29/yr" : "$15 lifetime"}
              </strong>{" "}
              via Creem License Key.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={ext.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Install {ext.name}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <ProUpgradeButton
              extensionKey={guide.extensionKey}
              label="Get Pro ($15)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            />
            {guide.extensionKey === "citeguard" && (
              <a
                href={EXTENSIONS.citeguard.creemAnnualUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cite-600/30 bg-cite-50 px-4 py-2.5 text-sm font-semibold text-cite-800 hover:bg-cite-100"
              >
                Annual ($29/yr)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Free tool vs Pro comparison: IEEE retracted-BibTeX guide only */}
      {guide.slug === "check-bibtex-retracted-before-ieee-submission" && (
        <section
          aria-labelledby="free-vs-pro-heading"
          className="mt-10 rounded-2xl border border-cite-600/25 bg-cite-50/40 p-6"
        >
          <h2 id="free-vs-pro-heading" className="text-xl font-bold tracking-tight text-slate-900">
            Free web auditor or CiteGuard Pro: which one fits this submission?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Use the{" "}
            <Link
              href="/tools/bibtex-retraction-auditor"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              free BibTeX Retraction Auditor
            </Link>{" "}
            when you have one <span className="font-mono">references.bib</span> or DOI list to check
            before this IEEE submission. You paste it in, review the flags, and download the cleaned
            file. No install or license is needed for that manual pass.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            The CiteGuard extension is the better fit when you would rather check references where
            you already work: it audits your Overleaf bibliography tab and Google Scholar results in
            one click, without exporting files. Its free tier covers a{" "}
            {EXTENSIONS.citeguard.freeTier.replace(/^Free /, "")}.
            CiteGuard Pro ({EXTENSIONS.citeguard.proLifetimePrice} lifetime or{" "}
            {EXTENSIONS.citeguard.proAnnualPrice}) adds:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
            {EXTENSIONS.citeguard.proFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cite-700" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            If you audit several Overleaf projects or co-author bibliographies before each
            submission round, compare both plans on the{" "}
            <Link href="/#pricing" className="font-medium text-slate-900 underline underline-offset-2">
              CiteFlow pricing section
            </Link>
            , or go straight to{" "}
            <a
              href={EXTENSIONS.citeguard.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              CiteGuard Pro lifetime on Creem ({EXTENSIONS.citeguard.proLifetimePrice})
            </a>{" "}
            or{" "}
            <a
              href={EXTENSIONS.citeguard.creemAnnualUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              the annual plan on Creem ({EXTENSIONS.citeguard.proAnnualPrice})
            </a>
            .
          </p>
        </section>
      )}

      {/* Free web tool vs Pro comparison: Overleaf retracted-references guide */}
      {guide.slug === "find-remove-retracted-references-overleaf-before-peer-review" && (
        <section
          aria-labelledby="free-vs-pro-overleaf-heading"
          className="mt-10 rounded-2xl border border-cite-600/25 bg-cite-50/40 p-6"
        >
          <h2
            id="free-vs-pro-overleaf-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Free web auditor or CiteGuard Pro: which one fits this Overleaf project?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Use the{" "}
            <Link
              href="/tools/bibtex-retraction-auditor"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              free BibTeX &amp; DOI Retraction Auditor
            </Link>{" "}
            when you need a one-off check of a single Overleaf <span className="font-mono">.bib</span>{" "}
            file before peer review. You copy the file contents out of Overleaf, paste them into the
            web tool, review the retraction flags, and fix the entries by hand. No install or license
            is needed for that manual pass.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            The CiteGuard extension is the better fit when you would rather check references inside
            the Overleaf project itself, without copying the <span className="font-mono">.bib</span>{" "}
            file out. Its free tier covers a {EXTENSIONS.citeguard.freeTier.replace(/^Free /, "")}.
            CiteGuard Pro ({EXTENSIONS.citeguard.proLifetimePrice} lifetime or{" "}
            {EXTENSIONS.citeguard.proAnnualPrice}) adds:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
            {EXTENSIONS.citeguard.proFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cite-700" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            If your Overleaf project splits references across several{" "}
            <span className="font-mono">.bib</span> files, or you repeat this check for co-author
            projects before each review round, compare both plans on the{" "}
            <Link href="/#pricing" className="font-medium text-slate-900 underline underline-offset-2">
              CiteFlow pricing section
            </Link>
            , or go straight to{" "}
            <a
              href={EXTENSIONS.citeguard.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              CiteGuard Pro lifetime on Creem ({EXTENSIONS.citeguard.proLifetimePrice})
            </a>{" "}
            or{" "}
            <a
              href={EXTENSIONS.citeguard.creemAnnualUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              the annual plan on Creem ({EXTENSIONS.citeguard.proAnnualPrice})
            </a>
            .
          </p>
        </section>
      )}

      {/* Free web tool vs Pro comparison: long AI research chats to LaTeX guide */}
      {guide.slug === "batch-export-ai-research-chats-to-latex-manuscript" && (
        <section
          aria-labelledby="free-vs-pro-ai-chats-heading"
          className="mt-10 rounded-2xl border border-tex-600/25 bg-tex-50/40 p-6"
        >
          <h2
            id="free-vs-pro-ai-chats-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Free web cleaner or TeXClip Pro: which one fits this AI conversation?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Use the{" "}
            <Link
              href="/tools/ai-latex-word-cleaner"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              free AI LaTeX, Markdown &amp; Word Equation Cleaner
            </Link>{" "}
            when you have one response, or a few copied turns, to turn into a{" "}
            <span className="font-mono">.tex</span> section. You paste the Markdown in, check the
            KaTeX preview, and download the file. No install or license is needed for that manual
            pass.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            The TeXClip extension is the better fit when the derivation runs across a long ChatGPT,
            Claude, or Perplexity thread and you would rather export it from the chat page than copy
            each turn. Its free tier covers a {EXTENSIONS.texclip.freeTier.replace(/^Free /, "")}.
            TeXClip Pro ({EXTENSIONS.texclip.proLifetimePrice} lifetime) adds:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
            {EXTENSIONS.texclip.proFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-tex-700" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            If you regularly turn multi-turn AI research chats into manuscript sections, compare the
            free tools and Pro on the{" "}
            <Link href="/#pricing" className="font-medium text-slate-900 underline underline-offset-2">
              CiteFlow pricing section
            </Link>
            , or go straight to{" "}
            <a
              href={EXTENSIONS.texclip.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              TeXClip Pro lifetime on Creem ({EXTENSIONS.texclip.proLifetimePrice})
            </a>
            .
          </p>
        </section>
      )}

      {/* Default Free web tool vs Pro comparison for all other guides */}
      {!CUSTOM_COMPARISON_SLUGS.has(guide.slug) && (
        <section
          aria-labelledby="free-vs-pro-default-heading"
          className={`mt-10 rounded-2xl border p-6 ${
            isCite
              ? "border-cite-600/25 bg-cite-50/40"
              : "border-tex-600/25 bg-tex-50/40"
          }`}
        >
          <h2
            id="free-vs-pro-default-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Free web tool vs {ext.name} Pro: which workflow fits?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Start with the{" "}
            <Link
              href={guide.toolPath}
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              free {guide.toolLabel}
            </Link>{" "}
            when you need a quick, one-off pass in your browser with no install or account. When you
            repeat this workflow across multi-file projects or full threads,{" "}
            <strong className="text-slate-900">{ext.name} Pro</strong> (
            {guide.extensionKey === "citeguard"
              ? `${EXTENSIONS.citeguard.proLifetimePrice} lifetime or ${EXTENSIONS.citeguard.proAnnualPrice}`
              : `${EXTENSIONS.texclip.proLifetimePrice} lifetime`}
            ) runs directly inside your browser tabs and unlocks:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
            {ext.proFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2
                  className={`mt-1 h-4 w-4 shrink-0 ${isCite ? "text-cite-700" : "text-tex-700"}`}
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Compare plans on the{" "}
            <Link href="/#pricing" className="font-medium text-slate-900 underline underline-offset-2">
              CiteFlow pricing section
            </Link>
            , or get a Creem license directly for{" "}
            <a
              href={ext.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2"
            >
              {ext.name} Pro lifetime ({ext.proLifetimePrice})
            </a>
            {guide.extensionKey === "citeguard" && (
              <>
                {" "}
                or{" "}
                <a
                  href={EXTENSIONS.citeguard.creemAnnualUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-slate-900 underline underline-offset-2"
                >
                  CiteGuard Pro annual ({EXTENSIONS.citeguard.proAnnualPrice})
                </a>
              </>
            )}
            .
          </p>
        </section>
      )}

      {/* FAQs */}
      <section className="mt-10">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {guide.faqs.map((faq) => (
            <div key={faq.question} className="p-5">
              <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600"><GuideText text={faq.answer} /></p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Guides */}
      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-base font-bold text-slate-900">Related Guides</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/guides/${r.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-400"
            >
              <div className="text-sm font-semibold text-slate-900 group-hover:underline">
                {r.shortTitle}
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">{r.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Companion Research Ecosystem Links */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <h2 className="text-sm font-bold text-slate-900">
          Companion Academic &amp; AI Research Tools
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-600">
          Pair CiteFlow with our sister zero-friction research tools for full manuscript preflight
          and AI workflow discovery:
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {ECOSYSTEM_TOOLS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-slate-400"
            >
              <div className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-900 group-hover:underline">
                <span>{item.name}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-600">{item.description}</p>
            </a>
          ))}
        </div>
      </section>

      <meta itemProp="url" content={pageUrl} />
    </article>
  );
}
