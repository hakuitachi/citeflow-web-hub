import type { Metadata } from "next";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy — CiteFlow Tools",
  description:
    "How CiteFlow Tools handles your input and which anonymous usage counts the site records.",
  alternates: { canonical: `${SITE.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy</h1>

      <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">Your tool input stays in your browser</h2>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        The BibTeX, LaTeX, CSV, and chat text you paste into CiteFlow tools is processed inside your
        browser tab. It is never sent to CiteFlow or stored by our usage counts. The BibTeX auditor and
        arXiv upgrader query public scholarly registries (such as Crossref, OpenAlex, and DBLP) with the
        DOIs or titles of the references being checked, which those services need to answer the lookup.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">Anonymous usage counts</h2>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        To understand which channels bring researchers here and which tools they use, the site records
        small first-party events on our own server:
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-6 text-sm leading-7 text-slate-700">
        <li>page views, with the visit source (the <code>utm_source</code> tag or the referring site&apos;s domain, otherwise &quot;direct&quot;) and the first page opened in the tab;</li>
        <li>tool uses, counted once per tool page when you type, paste, or use a tool control;</li>
        <li>clicks on copy and download buttons for results;</li>
        <li>clicks on purchase buttons and on links to the CiteGuard and TeXClip GitHub pages.</li>
      </ul>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Each event stores only the event type, the page path, the landing path, the visit source, the
        time, and whether it came from an internal test. We do not store IP addresses, browser
        fingerprints, or anything you type, and these counts set no cookies. The landing page and visit
        source are kept in your tab&apos;s session storage only until the tab is closed. The site also uses
        Vercel Web Analytics for aggregate page-view counts.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">Contact</h2>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Questions: <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
      </p>
    </div>
  );
}
