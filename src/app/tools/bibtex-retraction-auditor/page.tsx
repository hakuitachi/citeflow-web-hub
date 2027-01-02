import { ALL_GUIDES } from "@/data/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { BibtexAuditorTool } from "@/components/BibtexAuditorTool";
import { BIBTEX_GUIDES } from "@/data/guides-bibtex";
import { EXTENSIONS, SITE } from "@/config/site";
import { breadcrumbSchema, extensionSoftwareSchema, organizationSchema } from "@/lib/schema";
import { LanguageOffer } from "@/components/LanguageOffer";

export const metadata: Metadata = {
  title: "BibTeX Retraction Checker: Find Retracted Papers & Fake DOIs | CiteFlow",
  description:
    "Free BibTeX retraction checker. Paste a references.bib file to find retracted papers, AI-hallucinated or dead DOIs, and arXiv preprints with a published version. Runs in your browser with Crossref and OpenAlex.",
  alternates: {
    canonical: `${SITE.url}/tools/bibtex-retraction-auditor`,
    languages: {
      en: `${SITE.url}/tools/bibtex-retraction-auditor`,
      "zh-CN": `${SITE.url}/zh/tools/bibtex-retraction-auditor`,
    },
  },
  openGraph: {
    title: "BibTeX Retraction Checker: Find Retracted Papers & Fake DOIs",
    url: `${SITE.url}/tools/bibtex-retraction-auditor`,
    type: "website",
    images: [
      {
        url: "/og/bibtex-retraction-auditor.png",
        width: 1200,
        height: 630,
        alt: "BibTeX retraction and DOI auditor",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BibTeX Retraction Checker: Find Retracted Papers & Fake DOIs",
    images: ["/og/bibtex-retraction-auditor.png"],
  },
};


const FAQS = [
  {
    question: "How does the BibTeX Retraction Auditor check for retracted papers and fake DOIs?",
    answer:
      "Your browser queries Crossref and OpenAlex APIs directly for every DOI or title in your references.bib file. It flags retracted papers, expressions of concern, non-existent AI-hallucinated DOIs, and arXiv preprints that now have peer-reviewed journal or conference versions.",
  },
  {
    question: "Is my unpublished manuscript or references.bib file uploaded to a server?",
    answer:
      "No. Parsing, BibTeX formatting, and API lookups run 100% client-side in your browser tab. Your bibliography text is never stored on a CiteFlow backend.",
  },
  {
    question: "What is the difference between this free web auditor and CiteGuard Pro?",
    answer:
      "The free web auditor handles manual paste-and-check passes for a single references.bib file with no install. CiteGuard Pro ($15 lifetime or $29/yr) runs as a browser extension directly inside Overleaf, Google Scholar, arXiv, and IEEE Xplore for unlimited bulk project audits and 1-click arXiv-to-journal upgrades.",
  },
  {
    question: "Does it preserve my original Overleaf citation keys and protected acronyms?",
    answer:
      "Yes. Existing BibTeX keys stay intact so your \\cite{} commands keep compiling, and acronym capitalization (such as IEEE, LLM, DNA, and Transformer) is wrapped in braces when exporting cleaned BibTeX.",
  },
];

export default function BibtexAuditorPage() {
  const pageUrl = `${SITE.url}/tools/bibtex-retraction-auditor`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      breadcrumbSchema([
        { name: "Home", url: SITE.url },
        { name: "BibTeX & DOI Retraction Auditor", url: pageUrl },
      ]),
      extensionSoftwareSchema(
        "citeguard",
        pageUrl,
        "CiteFlow BibTeX & DOI Retraction Auditor",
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
      <LanguageOffer zhHref="/zh/tools/bibtex-retraction-auditor" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cite-600/25 bg-cite-50 px-3 py-1 text-xs font-semibold text-cite-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          100% Browser-Local · Crossref + OpenAlex Live API
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          BibTeX Retraction Checker for Retracted Papers and Fake DOIs
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Paste a references.bib file and check every citation for retracted papers,
          AI-hallucinated DOIs, and arXiv preprints that now have a published version.
          Free, no sign-up, and the file stays in your browser.
        </p>
      </div>

      <div className="mt-8">
        <BibtexAuditorTool />
      </div>

      <figure className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet="/demo/bibtex-retraction-checker-results-mobile.png"
            width={780}
            height={1188}
          />
        <img
          src="/demo/bibtex-retraction-checker-results.png"
          width={1140}
          height={500}
          loading="lazy"
          alt="BibTeX retraction checker results for the 5-case demo: one retracted paper, one arXiv preprint upgraded to its NeurIPS version, one DOI that resolves to a different title, and one DOI that does not resolve"
          className="h-auto w-full"
        />
        </picture>
        <figcaption className="border-t border-slate-200 px-4 py-3 text-xs leading-5 text-slate-600 sm:px-5">
          Real results from the built-in 5-case demo: a retracted paper, an arXiv preprint matched to its published NeurIPS version, a DOI that resolves to a different paper, and a DOI that does not resolve in Crossref or OpenAlex.
        </figcaption>
      </figure>

      <div className="mt-8 max-w-3xl">
        <p className="mt-3 text-base leading-7 text-slate-600">
          If the .bib file was exported from an ORCID works list, also{" "}
          <Link
            href="/guides/verify-orcid-bibtex-export-retractions-missing-dois"
            className="font-semibold text-cite-700 underline decoration-cite-700/30 underline-offset-2 hover:decoration-cite-700"
          >
            verify the ORCID BibTeX export for retractions and missing DOIs
          </Link>{" "}
          before you rely on those entries.
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          If the same submission also has benchmark tables pasted from Excel or Google Sheets, convert them with the{" "}
          <Link
            href="/tools/csv-to-latex-booktabs"
            className="font-semibold text-cite-700 underline decoration-cite-700/30 underline-offset-2 hover:decoration-cite-700"
          >
            CSV to LaTeX booktabs converter
          </Link>{" "}
          before you compile.
        </p>
      </div>

      {/* FAQ Section */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/#pricing" className="text-cite-700 hover:underline">
              Compare Free vs CiteGuard Pro
            </Link>
            <a
              href={EXTENSIONS.citeguard.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-700 underline underline-offset-2 hover:text-slate-900"
            >
              CiteGuard Pro ({EXTENSIONS.citeguard.proLifetimePrice})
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
            Related BibTeX &amp; Citation Integrity Guides
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-cite-700 hover:underline"
          >
            All {ALL_GUIDES.length} Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIBTEX_GUIDES.slice(0, 6).map((g) => (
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
