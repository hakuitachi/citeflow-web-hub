"use client";

import { useState, useMemo } from "react";
import {
  Copy,
  Check,
  Download,
  FileCode2,
  Eye,
  FileText,
  Sparkles,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import {
  SAMPLE_CHATGPT_OUTPUT,
  SAMPLE_CLAUDE_OUTPUT,
  normalizeToObsidianMarkdown,
  convertToCleanLatex,
  renderPreviewHtml,
  generateDocxBlob,
} from "@/lib/latex-cleaner";
import { EXTENSIONS } from "@/config/site";
import { ProUpgradeButton } from "@/components/ProUpgradeModal";
import { ResultHandoffCard } from "@/components/ResultHandoffCard";

function cleanerSummary(cleanLatex: string, stripCitations: boolean, booktabsTables: boolean): string {
  const displayEquations = (cleanLatex.match(/\\begin\{equation\}/g) || []).length;
  const withoutDisplay = cleanLatex.replace(/\\begin\{equation\}[\s\S]*?\\end\{equation\}/g, "");
  const inlineEquations = (withoutDisplay.match(/\$[^\$\n]+\$/g) || []).length;
  const tables = (cleanLatex.match(/\\begin\{tabular\}/g) || []).length;
  const lines = cleanLatex.split("\n").length;
  const chars = cleanLatex.length;
  const plural = (n: number, one: string, many: string) => n + " " + (n === 1 ? one : many);
  const modes = [
    stripCitations ? "citation markers stripped" : "citation markers kept",
    booktabsTables ? "booktabs tables" : "standard tables",
  ].join(", ");
  return (
    "Cleaned AI export: " +
    plural(displayEquations, "display equation", "display equations") + ", " +
    plural(inlineEquations, "inline equation", "inline equations") + ", " +
    plural(tables, "table", "tables") +
    " (" + modes + ") · " +
    chars.toLocaleString("en-US") + " characters, " +
    plural(lines, "line", "lines") + "."
  );
}

type OutputTab = "preview" | "latex" | "obsidian" | "word";

export function AiLatexCleanerTool() {
  const [input, setInput] = useState(SAMPLE_CHATGPT_OUTPUT);
  const [activeTab, setActiveTab] = useState<OutputTab>("preview");
  const [stripCitations, setStripCitations] = useState(true);
  const [booktabsTables, setBooktabsTables] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingDocx, setDownloadingDocx] = useState(false);

  const opts = useMemo(
    () => ({ stripCitations, booktabsTables }),
    [stripCitations, booktabsTables]
  );

  const obsidianMd = useMemo(() => normalizeToObsidianMarkdown(input, opts), [input, opts]);
  const cleanLatex = useMemo(() => convertToCleanLatex(input, opts), [input, opts]);
  const previewHtml = useMemo(() => renderPreviewHtml(input, opts, false), [input, opts]);
  const wordHtml = useMemo(() => renderPreviewHtml(input, opts, true), [input, opts]);

  async function copyText(key: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  }

  async function copyWordMathML() {
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        const htmlBlob = new Blob([wordHtml], { type: "text/html" });
        const textBlob = new Blob([obsidianMd], { type: "text/plain" });
        await navigator.clipboard.write([
          new ClipboardItem({ "text/html": htmlBlob, "text/plain": textBlob }),
        ]);
      } else {
        await navigator.clipboard.writeText(wordHtml);
      }
      setCopiedKey("word-mathml");
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      await navigator.clipboard.writeText(wordHtml);
      setCopiedKey("word-mathml");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  }

  function downloadFile(filename: string, content: string, mime: string) {
    const blob = new Blob([content + "\n"], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDownloadDocx() {
    setDownloadingDocx(true);
    try {
      const blob = await generateDocxBlob(input, opts);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "texclip-export.docx";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingDocx(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Main Split Workspace */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Raw AI Input */}
        <div className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="ai-raw-input" className="text-sm font-semibold text-slate-900">
              Raw ChatGPT / Claude / Perplexity Output
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setInput(SAMPLE_CHATGPT_OUTPUT)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                ChatGPT Sample
              </button>
              <button
                type="button"
                onClick={() => setInput(SAMPLE_CLAUDE_OUTPUT)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                Claude Sample
              </button>
              <button
                type="button"
                onClick={() => setInput("")}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" />
                Clear
              </button>
            </div>
          </div>

          <textarea
            id="ai-raw-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={16}
            spellCheck={false}
            placeholder="Paste raw ChatGPT, Claude, or Perplexity output with \( ... \), \[ ... \], and Markdown tables..."
            className="mt-3 flex-1 rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs leading-6 text-slate-800 outline-none transition focus:border-tex-600 focus:bg-white focus:ring-2 focus:ring-tex-600/15"
          />

          <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={stripCitations}
                onChange={(e) => setStripCitations(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-tex-600 focus:ring-tex-600"
              />
              Strip Perplexity <span className="font-mono">[1][2]</span> citations
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={booktabsTables}
                onChange={(e) => setBooktabsTables(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-tex-600 focus:ring-tex-600"
              />
              Use LaTeX <span className="font-mono">booktabs</span> tables
            </label>
          </div>
        </div>

        {/* Right: Multi-Format Output */}
        <div className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
            {[
              { id: "preview" as const, label: "Live Preview", icon: Eye },
              { id: "latex" as const, label: "Clean .tex", icon: FileCode2 },
              { id: "obsidian" as const, label: "Obsidian .md", icon: FileText },
              { id: "word" as const, label: "Word .docx", icon: Sparkles },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-tex-700 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Tab Body */}
          <div className="mt-4 flex-1">
            {activeTab === "preview" && (
              <div className="min-h-[340px] max-h-[440px] overflow-auto rounded-xl border border-slate-200 bg-[#FAF9F6] p-5 text-sm">
                {input.trim() ? (
                  <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
                ) : (
                  <p className="text-xs text-slate-400">
                    Paste AI output on the left to see live KaTeX equations and tables.
                  </p>
                )}
              </div>
            )}

            {activeTab === "latex" && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText("latex", cleanLatex)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {copiedKey === "latex" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedKey === "latex" ? "Copied LaTeX" : "Copy .tex"}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile("cleaned-ai-export.tex", cleanLatex, "text/x-tex")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .tex
                  </button>
                </div>
                <pre className="min-h-[300px] max-h-[400px] overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100">
                  <code>{cleanLatex}</code>
                </pre>
              </div>
            )}

            {activeTab === "obsidian" && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText("obsidian", obsidianMd)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {copiedKey === "obsidian" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedKey === "obsidian" ? "Copied Markdown" : "Copy Obsidian .md"}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile("obsidian-notes.md", obsidianMd, "text/markdown")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .md
                  </button>
                </div>
                <pre className="min-h-[300px] max-h-[400px] overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100">
                  <code>{obsidianMd}</code>
                </pre>
              </div>
            )}

            {activeTab === "word" && (
              <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Microsoft Word Native Export (.docx &amp; MathML)
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Choose <strong className="text-slate-900">Copy Word-Ready MathML</strong> to
                    paste editable native Word equations (OMML) and formatted tables directly into
                    an open Word document, or download a standalone OpenXML{" "}
                    <span className="font-mono">.docx</span> file generated locally in your browser.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={copyWordMathML}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-tex-700 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-tex-800"
                  >
                    {copiedKey === "word-mathml" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copiedKey === "word-mathml"
                      ? "Copied! Paste into Word (Ctrl+V)"
                      : "Copy Word-Ready MathML"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDocx}
                    disabled={downloadingDocx}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" />
                    {downloadingDocx ? "Building .docx..." : "Download .docx"}
                  </button>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-600">
                  <strong className="font-semibold text-slate-900">Zero-Cloud Privacy:</strong>{" "}
                  Both the MathML compiler (KaTeX) and the OpenXML archive builder (JSZip) execute
                  entirely inside your browser tab. Disconnect Wi-Fi and it still works.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result handoff: summary + TeXClip browser workflow + bundle / Pro */}
      {input.trim() && cleanLatex && (
        <ResultHandoffCard
          accent="tex"
          summary={cleanerSummary(cleanLatex, stripCitations, booktabsTables)}
          workflowLabel="Browser workflow"
          workflowTitle="Export AI math in one click inside ChatGPT, Claude & Gemini"
          workflowLinkLabel="TeXClip on GitHub"
          editorHref="https://github.com/hakuitachi/texclip?utm_source=citeflow&utm_medium=tool_result"
          editorName="TeXClip"
          editorDescription="TeXClip adds an export toolbar inside the AI chat itself, so a whole ChatGPT, Claude, or Gemini thread becomes clean LaTeX or Word without copy-pasting each answer."
          paidDescription="TeXClip Pro exports full AI conversations to Word and LaTeX. The $59 bundle contains eight downloadable academic templates and workbooks. It does not include Pro extension licenses."
          paidLinks={[
            {
              href: "https://draftledger.store/products/complete-academic-publishing-bundle?utm_source=citeflow&utm_medium=tool_result",
              label: "Complete Bundle — $59",
              primary: true,
            },
            {
              href: "https://www.creem.io/payment/prod_2qJAYnWdqCOfSoBs7Z5G8l?utm_source=citeflow&utm_medium=tool_result",
              label: "TeXClip Pro — $15 Lifetime",
            },
          ]}
        />
      )}

      {/* TeXClip Extension CTA */}
      <div className="rounded-2xl border border-tex-600/25 bg-tex-50 p-6 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-tex-700 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
              TeXClip Browser Extension
            </span>
            <h2 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900">
              Export entire ChatGPT, Claude &amp; Perplexity threads to Word .docx &amp; .tex in 1 click
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Stop copying message by message. TeXClip adds an inline export toolbar directly inside
              your AI chat workspace. Free for single-message copy; Pro is{" "}
              <strong className="font-semibold text-slate-900">$15 lifetime</strong> via Creem
              License Key.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={EXTENSIONS.texclip.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-tex-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-tex-800"
            >
              Install TeXClip Free
              <ExternalLink className="h-4 w-4" />
            </a>
            <ProUpgradeButton
              extensionKey="texclip"
              label="Get Pro ($15 Lifetime)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-tex-700/30 bg-white px-4 py-2.5 text-sm font-semibold text-tex-800 hover:bg-tex-100/50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
