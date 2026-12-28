"use client";

import { useMemo, useState } from "react";
import {
  Table2,
  Copy,
  Check,
  Download,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Minus,
  ExternalLink,
  SlidersHorizontal,
} from "lucide-react";
import {
  SAMPLE_PRESETS,
  detectAndParseTable,
  generateBooktabsLatex,
  type ColumnOptimization,
  type VenuePreset,
} from "@/lib/csv-to-latex";
import { EXTENSIONS } from "@/config/site";
import { ResultHandoffCard } from "@/components/ResultHandoffCard";
import { ZhProductCard } from "@/components/ZhProductCard";

const VENUE_LABELS: Record<VenuePreset, string> = {
  neurips: "NeurIPS",
  ieee: "IEEE",
  icml: "ICML / ICLR",
};

const FORMAT_LABELS = {
  csv: "CSV Detected",
  tsv: "TSV (Excel / Sheets)",
  markdown: "Markdown Table",
} as const;

const PRESET_LABEL_ZH: Record<string, string> = {
  "neurips-benchmark": "NeurIPS 基准对比（↑/↓）",
  "ieee-ablation": "IEEE 消融实验",
  "iclr-markdown": "ICLR Markdown 表格",
};

const FORMAT_LABEL_ZH = {
  csv: "识别为 CSV",
  tsv: "识别为 TSV（Excel / Sheets）",
  markdown: "识别为 Markdown 表格",
} as const;

export function CsvToLatexTool({ locale = "en" }: { locale?: "en" | "zh" }) {
  const zh = locale === "zh";
  const initial = SAMPLE_PRESETS[0];
  const [rawInput, setRawInput] = useState(initial.data);
  const [venue, setVenue] = useState<VenuePreset>(initial.venue);
  const [useSiunitx, setUseSiunitx] = useState(true);
  const [underlineSecondBest, setUnderlineSecondBest] = useState(true);
  const [useResizebox, setUseResizebox] = useState(false);
  const [caption, setCaption] = useState(initial.caption);
  const [label, setLabel] = useState(initial.tableLabel);
  const [customModes, setCustomModes] = useState<Record<number, ColumnOptimization>>({});
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => detectAndParseTable(rawInput), [rawInput]);

  const effectiveModes = useMemo<ColumnOptimization[]>(() => {
    if (!parsed) return [];
    return parsed.defaultOptimization.map((def, idx) => customModes[idx] ?? def);
  }, [parsed, customModes]);

  const output = useMemo(() => {
    if (!parsed) return null;
    return generateBooktabsLatex(parsed, {
      venue,
      useSiunitx,
      underlineSecondBest,
      useResizebox,
      caption,
      label,
      columnModes: effectiveModes,
    });
  }, [parsed, venue, useSiunitx, underlineSecondBest, useResizebox, caption, label, effectiveModes]);

  function loadPreset(presetId: string) {
    const preset = SAMPLE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setRawInput(preset.data);
    setVenue(preset.venue);
    setCaption(preset.caption);
    setLabel(preset.tableLabel);
    setCustomModes({});
  }

  function cycleColumnMode(colIdx: number) {
    const current = effectiveModes[colIdx] ?? "none";
    const next: ColumnOptimization =
      current === "max" ? "min" : current === "min" ? "none" : "max";
    setCustomModes((prev) => ({ ...prev, [colIdx]: next }));
  }

  async function handleCopy() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output.latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
    }
  }

  function handleDownload() {
    if (!output) return;
    const blob = new Blob([output.latex], { type: "application/x-tex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = (label || "table").replace(/[^a-zA-Z0-9_-]/g, "_");
    a.download = `${safeName}.tex`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Top Toolbar: Presets & Venue */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {zh ? "示例数据：" : "Sample Presets:"}
            </span>
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadPreset(preset.id)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-tex-600/40 hover:bg-tex-50 hover:text-tex-800"
              >
                {zh ? PRESET_LABEL_ZH[preset.id] ?? preset.label : preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {zh ? "会议/期刊格式：" : "Venue Preset:"}
            </span>
            {(
              [
                { id: "neurips", label: "NeurIPS" },
                { id: "ieee", label: "IEEE (table*)" },
                { id: "icml", label: "ICML / ICLR" },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVenue(v.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  venue === v.id
                    ? "bg-tex-700 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input + Controls */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="csv-table-input" className="text-sm font-semibold text-slate-900">
                {zh ? "粘贴 CSV、Excel / Sheets 的 TSV，或 Markdown 表格" : "Paste CSV, Excel / Sheets TSV, or Markdown Table"}
              </label>
              {parsed && (
                <span className="inline-flex items-center gap-1 rounded-full border border-tex-600/25 bg-tex-50 px-2.5 py-0.5 text-[11px] font-semibold text-tex-800">
                  <Table2 className="h-3 w-3" />
                  {zh
                    ? `${FORMAT_LABEL_ZH[parsed.format]} · ${parsed.rows.length} 行 × ${parsed.headers.length} 列`
                    : `${FORMAT_LABELS[parsed.format]} · ${parsed.rows.length} rows × ${parsed.headers.length} cols`}
                </span>
              )}
            </div>
            <textarea
              id="csv-table-input"
              value={rawInput}
              onChange={(e) => {
                setRawInput(e.target.value);
                setCustomModes({});
              }}
              rows={9}
              spellCheck={false}
              placeholder="Model,Accuracy (%),Latency (ms)&#10;Baseline,78.4,8.2&#10;Proposed,84.6,5.1"
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 font-mono text-xs leading-6 text-slate-800 focus:border-tex-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-tex-600/15"
            />
          </div>

          {/* Per-column Auto-Bold Controls */}
          {parsed && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-tex-700" />
                {zh ? "按列自动加粗最优值" : "Per-Column Auto-Bold Best Value"}
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {zh ? (
                  <>
                    点击任一数值列标签，可在 <span className="font-semibold text-slate-700">最大 ↑</span>（加粗最大值）、
                    <span className="font-semibold text-slate-700">最小 ↓</span>（加粗最小值）和
                    <span className="font-semibold text-slate-700">关闭</span>之间切换。
                  </>
                ) : (
                  <>
                    Click any numeric column chip to toggle <span className="font-semibold text-slate-700">Max ↑</span> (bold highest),{" "}
                    <span className="font-semibold text-slate-700">Min ↓</span> (bold lowest), or{" "}
                    <span className="font-semibold text-slate-700">Off</span>.
                  </>
                )}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {parsed.headers.map((header, idx) => {
                  const isNum = parsed.numericColumns[idx];
                  const mode = effectiveModes[idx] ?? "none";
                  if (!isNum) {
                    return (
                      <span
                        key={`col-${idx}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-400"
                      >
                        {header} · {zh ? "文本" : "Text"}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={`col-${idx}`}
                      type="button"
                      onClick={() => cycleColumnMode(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        mode === "max"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                          : mode === "min"
                            ? "border-tex-600/30 bg-tex-50 text-tex-800 hover:bg-tex-100"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span>{header}</span>
                      {mode === "max" && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] text-white">
                          <ArrowUp className="h-2.5 w-2.5" /> {zh ? "最大" : "Max"}
                        </span>
                      )}
                      {mode === "min" && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-tex-700 px-1.5 py-0.5 text-[10px] text-white">
                          <ArrowDown className="h-2.5 w-2.5" /> {zh ? "最小" : "Min"}
                        </span>
                      )}
                      {mode === "none" && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-600">
                          <Minus className="h-2.5 w-2.5" /> {zh ? "关闭" : "Off"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Formatting Toggles & Caption/Label */}
              <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={useSiunitx}
                    onChange={(e) => setUseSiunitx(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-tex-700 focus:ring-tex-600"
                  />
                  <span>
                    {zh ? "使用 " : "Use "}<code className="font-mono text-[11px]">siunitx</code>{zh ? " S 列对齐小数点" : " S-columns"}
                  </span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={underlineSecondBest}
                    onChange={(e) => setUnderlineSecondBest(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-tex-700 focus:ring-tex-600"
                  />
                  <span>{zh ? "给次优值加下划线" : "Underline 2nd-best value"}</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={useResizebox}
                    onChange={(e) => setUseResizebox(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-tex-700 focus:ring-tex-600"
                  />
                  <span>
                    {zh ? "用 " : "Wrap with "}<code className="font-mono text-[11px]">\resizebox&#123;\linewidth&#125;&#123;!&#125;</code>{zh ? " 缩放到页宽" : ""}
                  </span>
                </label>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="table-caption" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {zh ? "表格标题（Caption）" : "Table Caption"}
                  </label>
                  <input
                    id="table-caption"
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-tex-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="table-label" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {zh ? "LaTeX 标签（Label）" : "LaTeX Label"}
                  </label>
                  <input
                    id="table-label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 focus:border-tex-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Booktabs Preview + Generated LaTeX */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Rendered Booktabs Table Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                {zh ? "出版级表格预览（booktabs 样式）" : "Publication Table Preview (booktabs style)"}
              </h2>
              <div className="flex items-center gap-3 text-[11px] text-slate-500">
                <span className="font-bold text-slate-900">{zh ? "加粗 = 最优" : "Bold = Best"}</span>
                {underlineSecondBest && <span className="underline text-slate-700">{zh ? "下划线 = 次优" : "Underline = 2nd Best"}</span>}
              </div>
            </div>

            {parsed && output ? (
              <div className="mt-4 overflow-x-auto">
                <p className="mb-2.5 text-center text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Table 1:</span> {caption}
                </p>
                <table className="w-full min-w-[460px] border-collapse text-xs">
                  <thead>
                    <tr className="border-t-2 border-b border-slate-900">
                      {parsed.headers.map((h, i) => (
                        <th
                          key={`th-${i}`}
                          className={`px-3 py-2 font-semibold text-slate-900 ${
                            i === 0 && !parsed.numericColumns[i] ? "text-left" : "text-right"
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="border-b-2 border-slate-900">
                    {output.rankedRows.map((row, rIdx) => (
                      <tr key={`tr-${rIdx}`} className="hover:bg-slate-50/70">
                        {row.map((cell, cIdx) => (
                          <td
                            key={`td-${rIdx}-${cIdx}`}
                            className={`px-3 py-2 tabular-nums ${
                              cIdx === 0 && !parsed.numericColumns[cIdx]
                                ? "text-left font-medium text-slate-800"
                                : "text-right text-slate-700"
                            } ${cell.isBest ? "font-bold text-slate-950" : ""} ${
                              cell.isSecondBest ? "underline decoration-slate-500 underline-offset-2" : ""
                            }`}
                          >
                            {cell.cleanDisplay}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
                {zh
                  ? "请至少粘贴一行表头和一行数据（CSV、TSV 或 Markdown 表格）以生成预览。"
                  : "Paste at least a header row and one data row (CSV, TSV, or Markdown table) to render preview."}
              </div>
            )}
          </div>

          {/* Generated LaTeX Code */}
          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-slate-100 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-white">{zh ? "生成的 LaTeX 代码" : "Generated LaTeX Code"}</span>
                {output && (
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-tex-100">
                    \usepackage&#123;{output.packages.join(", ")}&#125;
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!output}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-tex-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-tex-700 disabled:opacity-40"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? (zh ? "已复制" : "Copied!") : zh ? "复制 LaTeX" : "Copy LaTeX"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!output}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-800 disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  {zh ? "下载 .tex" : "Download .tex"}
                </button>
              </div>
            </div>
            <pre className="mt-3 max-h-[380px] overflow-auto rounded-xl bg-slate-900/90 p-3.5 font-mono text-xs leading-6 text-slate-200">
              <code>{output ? output.latex : zh ? "% 粘贴表格数据以生成 booktabs LaTeX。" : "% Paste tabular data to generate booktabs LaTeX."}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Result handoff: summary + VS Code/Cursor batch workflow + bundle / Pro */}
      {parsed && output && zh && (
        <ZhProductCard
          product="booktabs"
          summary={`已生成 booktabs LaTeX 表格：${parsed.rows.length} 行数据 × ${parsed.headers.length} 列（${[
            `${VENUE_LABELS[venue]} 格式`,
            useSiunitx ? "siunitx 小数点对齐" : "普通数值列",
            underlineSecondBest ? "次优值加下划线" : "次优值未标记",
            ...(useResizebox ? ["resizebox 缩放到 \\linewidth"] : []),
          ].join("，")}）。`}
        />
      )}
      {parsed && output && !zh && (
        <ResultHandoffCard
          accent="tex"
          summary={`Generated booktabs LaTeX table: ${parsed.rows.length} data ${parsed.rows.length === 1 ? "row" : "rows"} × ${parsed.headers.length} ${parsed.headers.length === 1 ? "column" : "columns"} (${[
            `${VENUE_LABELS[venue]} preset`,
            useSiunitx ? "siunitx alignment" : "standard numeric columns",
            underlineSecondBest ? "2nd best underlined" : "2nd best not marked",
            ...(useResizebox ? ["resizebox to \\linewidth"] : []),
          ].join(", ")}).`}
          workflowLabel="Browser extension"
          workflowTitle="Export AI chat tables to booktabs LaTeX and Word with TeXClip"
          workflowLinkLabel="Get TeXClip from GitHub Releases"
          editorHref="https://github.com/hakuitachi/texclip/releases/latest?utm_source=citeflow&utm_medium=tool_result"
          editorName="TeXClip"
          editorDescription="TeXClip is a browser extension for Chrome, Firefox, and Edge, installed from its GitHub releases. It exports ChatGPT, Claude, DeepSeek, and Perplexity answers, including Markdown tables, to publication-ready LaTeX with booktabs tables and to editable Word documents, locally in your browser."
          paidDescription="TeXClip Pro exports full AI conversations, including tables, to Word and LaTeX. The $59 bundle contains eight downloadable academic templates and workbooks. It does not include Pro extension licenses."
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

      {/* Conversion CTA Card: TeXClip Pro + Draft & Ledger Companion */}
      <div className="rounded-2xl border border-tex-600/25 bg-gradient-to-br from-tex-50/70 via-white to-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-tex-100 px-2.5 py-0.5 text-[11px] font-semibold text-tex-800">
              <Sparkles className="h-3 w-3" />
              {zh ? "一键导出 AI 科研对话" : "Export AI Research Threads in 1 Click"}
            </div>
            <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
              {zh ? "需要把完整的 ChatGPT、Claude、Perplexity 对话导出为 Word（.docx）或 LaTeX？" : "Need full ChatGPT, Claude & Perplexity conversations in Word (.docx) or LaTeX?"}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {zh ? (
                <>
                  <strong>TeXClip Pro（$15 买断）</strong>完全在 Chrome、Firefox 和 Edge 本地运行，一键把多轮 AI 推导、可编辑的 Word 公式和 Markdown 表格转换为干净的 Overleaf{" "}
                  <span className="font-mono">.tex</span> 和 <span className="font-mono">.docx</span>。
                </>
              ) : (
                <>
                  <strong>TeXClip Pro ($15 Lifetime)</strong> runs 100% locally in Chrome, Firefox, and
                  Edge—turning multi-turn AI derivations, native editable Word equations, and Markdown
                  tables into clean Overleaf <span className="font-mono">.tex</span> and{" "}
                  <span className="font-mono">.docx</span> with one click.
                </>
              )}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
            <a
              href={EXTENSIONS.texclip.creemLifetimeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-tex-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-tex-800"
            >
              {zh ? "购买 TeXClip Pro — $15 买断" : "Get TeXClip Pro — $15 Lifetime"}
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://draftledger.store/tools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
            >
              {zh ? "Draft & Ledger LaTeX 投稿前检查" : "Draft & Ledger LaTeX Preflight"}
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
