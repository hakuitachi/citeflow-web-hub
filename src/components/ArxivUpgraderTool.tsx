"use client";

import { useState } from "react";
import {
  RefreshCw,
  Copy,
  Check,
  Download,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  FileText,
} from "lucide-react";
import {
  SAMPLE_ARXIV_IDS,
  SAMPLE_ARXIV_BIBTEX,
  parseArxivBatchInput,
  upgradeSingleArxiv,
  type ArxivUpgradeResult,
} from "@/lib/arxiv-upgrader";
import { EXTENSIONS } from "@/config/site";
import { ResultHandoffCard } from "@/components/ResultHandoffCard";

export function ArxivUpgraderTool() {
  const [input, setInput] = useState(SAMPLE_ARXIV_IDS);
  const [results, setResults] = useState<ArxivUpgradeResult[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function runUpgrade(sourceText?: string) {
    const target = sourceText ?? input;
    const parsed = parseArxivBatchInput(target);
    if (parsed.length === 0) {
      setResults([]);
      return;
    }
    setRunning(true);
    setResults([]);
    setProgress({ done: 0, total: parsed.length });

    const out: ArxivUpgradeResult[] = [];
    for (let i = 0; i < parsed.length; i++) {
      const res = await upgradeSingleArxiv(parsed[i]);
      out.push(res);
      setResults([...out]);
      setProgress({ done: i + 1, total: parsed.length });
    }
    setRunning(false);
  }

  const combinedBibtex = results.map((r) => r.upgradedBibtex).join("\n\n");
  const upgradedCount = results.filter((r) => r.status === "upgraded").length;
  const preprintCount = results.filter((r) => r.status === "preprint").length;

  async function handleCopyAll() {
    if (!combinedBibtex) return;
    try {
      await navigator.clipboard.writeText(combinedBibtex);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // Ignore
    }
  }

  async function handleCopyOne(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore
    }
  }

  function handleDownload() {
    if (!combinedBibtex) return;
    const blob = new Blob([combinedBibtex + "\n"], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "upgraded.bib";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label htmlFor="arxiv-batch-input" className="text-sm font-semibold text-slate-900">
              Paste arXiv IDs, arXiv URLs, or Raw BibTeX Entries
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Supports <span className="font-mono">1706.03762</span>,{" "}
              <span className="font-mono">https://arxiv.org/abs/1512.03385</span>, or{" "}
              <span className="font-mono">@misc&#123;...&#125;</span> (preserves your cite keys).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setInput(SAMPLE_ARXIV_IDS)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cite-600/40 hover:bg-cite-50 hover:text-cite-800"
            >
              Load 4 Sample arXiv Papers
            </button>
            <button
              type="button"
              onClick={() => setInput(SAMPLE_ARXIV_BIBTEX)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cite-600/40 hover:bg-cite-50 hover:text-cite-800"
            >
              Load Sample BibTeX
            </button>
          </div>
        </div>

        <textarea
          id="arxiv-batch-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={6}
          spellCheck={false}
          placeholder="1706.03762&#10;https://arxiv.org/abs/1512.03385&#10;arXiv:2106.09685v2"
          className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 font-mono text-xs leading-6 text-slate-800 focus:border-cite-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cite-600/15"
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={running || !input.trim()}
            onClick={() => runUpgrade()}
            className="inline-flex items-center gap-2 rounded-xl bg-cite-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cite-800 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${running ? "animate-spin" : ""}`} />
            {running
              ? `Checking registries (${progress.done}/${progress.total})...`
              : "Upgrade arXiv Citations Now"}
          </button>

          {results.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cite-600/30 bg-cite-50 px-4 py-2 text-xs font-semibold text-cite-800 transition hover:bg-cite-100"
              >
                {copiedAll ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedAll ? "Copied All BibTeX!" : "Replace & Copy Upgraded BibTeX"}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                Download upgraded.bib
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      {results.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Checked Entries</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">{results.length}</div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="text-xs font-medium text-emerald-700">Published Upgrades</div>
            <div className="mt-1 text-2xl font-bold text-emerald-800">{upgradedCount}</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="text-xs font-medium text-amber-700">Still Preprint</div>
            <div className="mt-1 text-2xl font-bold text-amber-800">{preprintCount}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Data Source</div>
            <div className="mt-1 text-sm font-semibold text-slate-800">OpenAlex + Crossref</div>
          </div>
        </div>
      )}

      {/* Per-Paper Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {r.status === "upgraded" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Published Upgrade Found
                      </span>
                    ) : r.status === "preprint" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        <Clock className="h-3.5 w-3.5" />
                        Still Preprint
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Lookup Incomplete
                      </span>
                    )}
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                      arXiv:{r.baseArxivId}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      Source: {r.source}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-slate-900">{r.title}</h3>
                  {r.authors && (
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{r.authors}</p>
                  )}

                  {r.status === "upgraded" && r.publishedVenue ? (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="text-slate-400 line-through">
                        arXiv preprint ({r.preprintYear})
                      </span>
                      <span className="font-semibold text-emerald-700">
                        → {r.publishedVenue} ({r.publishedYear})
                      </span>
                      {r.publishedDoi && (
                        <a
                          href={`https://doi.org/${r.publishedDoi}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-cite-700 hover:underline"
                        >
                          DOI: {r.publishedDoi}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-600">{r.note}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyOne(r.id, r.upgradedBibtex)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  {copiedId === r.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === r.id ? "Copied" : "Copy Entry"}
                </button>
              </div>

              <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs leading-6 text-slate-200">
                <code>{r.upgradedBibtex}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* Combined Output Preview */}
      {results.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-slate-100 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-cite-100" />
              <span className="text-xs font-semibold text-white">
                Combined Upgraded BibTeX ({results.length} entries)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex items-center gap-1.5 rounded-lg bg-cite-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cite-700"
              >
                {copiedAll ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedAll ? "Copied!" : "Copy All"}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" />
                upgraded.bib
              </button>
            </div>
          </div>
          <pre className="mt-3 max-h-[320px] overflow-auto rounded-xl bg-slate-900/90 p-3.5 font-mono text-xs leading-6 text-slate-200">
            <code>{combinedBibtex}</code>
          </pre>
        </div>
      )}

      {/* Result handoff: summary + VS Code/Cursor batch workflow + bundle / Pro */}
      {results.length > 0 && !running && (
        <ResultHandoffCard
          accent="cite"
          summary={(() => {
            const incomplete = results.filter((r) => r.status === "not-found").length;
            const plural = (n: number, one: string, many: string) => n + " " + (n === 1 ? one : many);
            const extra = incomplete ? ", " + plural(incomplete, "lookup incomplete", "lookups incomplete") : "";
            return (
              "Processed " + plural(results.length, "entry", "entries") + ": " +
              upgradedCount + " upgraded to a peer-reviewed venue, " +
              preprintCount + " still " + (preprintCount === 1 ? "preprint" : "preprints") +
              extra + "."
            );
          })()}
          editorHref="https://open-vsx.org/extension/draftledger/citecheck-bibtex?utm_source=citeflow&utm_medium=tool_result"
          editorName="CiteCheck for BibTeX"
          editorDescription="Upgrade arXiv preprints and check retractions across every .bib file in your workspace, and review the findings next to your manuscript."
          paidDescription="CiteGuard Pro upgrades arXiv citations and flags retractions inside Google Scholar, arXiv, IEEE Xplore, and Overleaf. The $59 bundle contains eight downloadable academic templates and workbooks. It does not include Pro extension licenses."
          paidLinks={[
            {
              href: "https://draftledger.store/products/complete-academic-publishing-bundle?utm_source=citeflow&utm_medium=tool_result",
              label: "Complete Bundle — $59",
              primary: true,
            },
            {
              href: "https://www.creem.io/payment/prod_iJaDsaIoPeL5HyQDk4lAn?utm_source=citeflow&utm_medium=tool_result",
              label: "CiteGuard Pro — $15 Lifetime",
            },
          ]}
        />
      )}

      {/* Conversion CTA Card: CiteGuard Pro */}
      <div className="rounded-2xl border border-cite-600/25 bg-gradient-to-br from-cite-50/70 via-white to-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cite-100 px-2.5 py-0.5 text-[11px] font-semibold text-cite-800">
              <ShieldCheck className="h-3 w-3" />
              In-Page Google Scholar, arXiv, IEEE &amp; Overleaf Auditing
            </div>
            <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
              Automate arXiv upgrades &amp; retraction checks directly inside Overleaf and Scholar
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              <strong>CiteGuard Pro</strong> adds 1-click batch BibTeX auditing, real-time
              retraction alerts, hallucinated DOI detection, and arXiv-to-venue upgrades right on
              Google Scholar, arXiv, IEEE Xplore, and Overleaf—100% locally in your browser.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
            <a
              href={EXTENSIONS.citeguard.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cite-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cite-800"
            >
              CiteGuard Pro — $15 Lifetime
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={EXTENSIONS.citeguard.creemAnnualUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cite-600/35 bg-white px-4 py-3 text-sm font-semibold text-cite-800 transition hover:bg-cite-50"
            >
              Annual Plan — $29/yr
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
