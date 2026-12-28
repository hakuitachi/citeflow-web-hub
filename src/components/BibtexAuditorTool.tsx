"use client";

import { useState, useMemo } from "react";
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Copy,
  Check,
  Download,
  Play,
  RotateCcw,
  ExternalLink,
  Loader2,
  FileText,
} from "lucide-react";
import {
  auditBibliography,
  DEMO_BIBTEX,
  type AuditResult,
  type AuditStatus,
} from "@/lib/bibtex-auditor";
import { EXTENSIONS } from "@/config/site";
import { ProUpgradeButton } from "@/components/ProUpgradeModal";
import { ResultHandoffCard } from "@/components/ResultHandoffCard";
import { ZhProductCard } from "@/components/ZhProductCard";
import type { AuditIssue } from "@/lib/bibtex-auditor";

const STATUS_META: Record<
  AuditStatus,
  { label: string; badgeClass: string; icon: typeof CheckCircle2 }
> = {
  verified: {
    label: "Verified",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2,
  },
  retracted: {
    label: "Retracted",
    badgeClass: "border-red-200 bg-red-50 text-red-800",
    icon: ShieldAlert,
  },
  hallucinated: {
    label: "Hallucinated / 404",
    badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
    icon: ShieldAlert,
  },
  "arxiv-upgraded": {
    label: "arXiv → Published",
    badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-800",
    icon: Sparkles,
  },
  formatting: {
    label: "Formatting Fix",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    icon: AlertTriangle,
  },
};

const STATUS_LABEL_ZH: Record<AuditStatus, string> = {
  verified: "已核实",
  retracted: "已撤稿",
  hallucinated: "疑似虚构 / 404",
  "arxiv-upgraded": "arXiv → 已发表",
  formatting: "格式修正",
};

function zhIssueMessage(issue: AuditIssue): string {
  const m = issue.message;
  switch (issue.code) {
    case "TITLE_CASE":
      return "标题中有未加花括号的缩写（BibTeX 会把它转成小写，除非用 {花括号} 保护）。";
    case "MISSING_YEAR":
      return "缺少年份（year）字段。";
    case "DOI_NOT_FOUND": {
      const doi = m.match(/DOI "([^"]*)"/)?.[1] ?? "";
      return `DOI “${doi}” 在 Crossref 和 OpenAlex 中都无法解析，很可能是 AI 虚构或格式错误的 DOI。`;
    }
    case "RETRACTED":
      return m.includes("OpenAlex")
        ? "OpenAlex 学术元数据将该文献标记为已撤稿（RETRACTED）。"
        : "Crossref 的更新记录（updated-by）显示该文献有正式撤稿通知。";
    case "TITLE_MISMATCH": {
      const mm = m.match(/different paper: "(.*)" \(similarity (\d+)%\)/);
      return mm
        ? `该 DOI 对应的是另一篇论文：“${mm[1]}”（标题相似度 ${mm[2]}%）。`
        : "该 DOI 对应的是另一篇论文，请核对标题。";
    }
    case "ARXIV_PUBLISHED": {
      const mm = m.match(/Published version found in (.*?)(?: \((\d{4})\))?\. Upgraded/);
      return mm
        ? `已在 ${mm[1]}${mm[2] ? `（${mm[2]} 年）` : ""}找到正式发表版本，已自动升级 BibTeX。`
        : "已找到正式发表版本，已自动升级 BibTeX。";
    }
    default:
      return m;
  }
}

export function BibtexAuditorTool({ locale = "en" }: { locale?: "en" | "zh" }) {
  const zh = locale === "zh";
  const [input, setInput] = useState(DEMO_BIBTEX);
  const [results, setResults] = useState<AuditResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [hasAudited, setHasAudited] = useState(false);

  const summary = useMemo(() => {
    return {
      total: results.length,
      verified: results.filter((r) => r.status === "verified").length,
      retracted: results.filter((r) => r.status === "retracted").length,
      hallucinated: results.filter((r) => r.status === "hallucinated").length,
      upgraded: results.filter((r) => r.status === "arxiv-upgraded").length,
      formatting: results.filter((r) => r.status === "formatting").length,
    };
  }, [results]);

  const cleanedBibtex = useMemo(() => {
    return results.map((r) => r.cleanedBibtex).join("\n\n");
  }, [results]);

  async function handleRunAudit() {
    if (!input.trim()) {
      setError(zh ? "请至少粘贴一条 BibTeX 条目、DOI 或 arXiv 编号再开始检查。" : "Paste at least one BibTeX entry, DOI, or arXiv ID to audit.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const audited = await auditBibliography(input);
      if (audited.length === 0) {
        setError(zh ? "未识别到有效的 BibTeX 条目或 DOI。" : "No valid BibTeX entries or DOIs detected.");
      }
      setResults(audited);
      setHasAudited(true);
    } catch {
      setError(zh ? "连接 Crossref/OpenAlex 时出现网络错误，请稍后重试。" : "Network error while contacting Crossref/OpenAlex. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyCleaned() {
    if (!cleanedBibtex) return;
    await navigator.clipboard.writeText(cleanedBibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleDownloadBib() {
    if (!cleanedBibtex) return;
    const blob = new Blob([cleanedBibtex + "\n"], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cleaned-references.bib";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      {/* Input Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label
              htmlFor="bibtex-input"
              className="text-sm font-semibold text-slate-900"
            >
              {zh ? (<>粘贴 BibTeX（<span className="font-mono">.bib</span>）、DOI 或 arXiv 编号</>) : (<>Paste BibTeX (<span className="font-mono">.bib</span>), DOIs, or arXiv IDs</>)}
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              {zh
                ? "在你的浏览器中直接查询公开的 Crossref 和 OpenAlex 接口，服务器不保存任何内容。"
                : "Runs live in your browser against public Crossref & OpenAlex APIs. Zero server storage."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setInput(DEMO_BIBTEX);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              <FileText className="h-3.5 w-3.5" />
              {zh ? "载入 5 条示例" : "Load 5-Case Demo"}
            </button>
            <button
              type="button"
              onClick={() => {
                setInput("");
                setResults([]);
                setHasAudited(false);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {zh ? "清空" : "Clear"}
            </button>
          </div>
        </div>

        <textarea
          id="bibtex-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={11}
          spellCheck={false}
          placeholder={zh ? "@article{key, title={...}, doi={10.1038/...}}，或每行一个 DOI" : "@article{key, title={...}, doi={10.1038/...}} or one DOI per line"}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs leading-6 text-slate-800 outline-none transition focus:border-cite-600 focus:bg-white focus:ring-2 focus:ring-cite-600/15"
        />

        {error && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleRunAudit}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cite-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cite-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {zh ? "正在通过 Crossref 和 OpenAlex 检查…" : "Auditing via Crossref & OpenAlex..."}
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                {zh ? "开始检查撤稿与 DOI" : "Run Live Retraction & DOI Audit"}
              </>
            )}
          </button>

          <p className="text-xs text-slate-500">
            {zh ? "检查项：" : "Checks: "}<span className="font-medium text-slate-700">{zh ? "撤稿" : "Retractions"}</span> ·{" "}
            <span className="font-medium text-slate-700">{zh ? "虚构/404 DOI" : "Fake/404 DOIs"}</span> ·{" "}
            <span className="font-medium text-slate-700">{zh ? "arXiv → 已发表" : "arXiv → Published"}</span> ·{" "}
            <span className="font-medium text-slate-700">{zh ? "缩写花括号保护" : "Acronym Braces"}</span>
          </p>
        </div>
      </div>

      {/* Results Section */}
      {hasAudited && results.length > 0 && (
        <div className="space-y-6">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: zh ? "条目总数" : "Total Entries", value: summary.total, tone: "text-slate-900 bg-white border-slate-200" },
              { label: zh ? "已核实" : "Verified", value: summary.verified, tone: "text-emerald-800 bg-emerald-50 border-emerald-200" },
              { label: zh ? "已撤稿" : "Retracted", value: summary.retracted, tone: "text-red-800 bg-red-50 border-red-200" },
              { label: zh ? "疑似虚构" : "Hallucinated", value: summary.hallucinated, tone: "text-rose-800 bg-rose-50 border-rose-200" },
              { label: zh ? "arXiv 已升级" : "arXiv Upgraded", value: summary.upgraded, tone: "text-indigo-800 bg-indigo-50 border-indigo-200" },
              { label: zh ? "格式修正" : "Format Fixes", value: summary.formatting, tone: "text-amber-800 bg-amber-50 border-amber-200" },
            ].map((stat) => (
              <div key={stat.label} className={`rounded-xl border p-3.5 ${stat.tone}`}>
                <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                <div className="mt-0.5 text-xs font-medium opacity-85">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Audit Cards */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900">
                {zh ? "逐条核查报告" : "Entry-by-Entry Verification Report"}
              </h2>
            </div>
            <div className="divide-y divide-slate-200">
              {results.map((item) => {
                const meta = STATUS_META[item.status];
                const Icon = meta.icon;
                return (
                  <div key={item.id} className="p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {zh ? STATUS_LABEL_ZH[item.status] : meta.label}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">
                            @{item.entryType}&#123;{item.citeKey}&#125;
                          </span>
                          {item.source && (
                            <span className="text-xs text-slate-400">{zh ? "来源：" : "via "}{item.source === "Local Parser" && zh ? "本地解析" : item.source}</span>
                          )}
                        </div>
                        <h3 className="mt-2 text-sm font-semibold text-slate-900 break-words">
                          {item.canonicalTitle || item.inputTitle}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 break-all">
                          {item.canonicalVenue ? `${item.canonicalVenue} · ` : ""}
                          {item.canonicalYear || item.inputYear || (zh ? "年份未知" : "Year n/a")}
                          {(() => {
                              const shownDoi =
                                item.status === "arxiv-upgraded"
                                  ? item.canonicalDoi && !/^10\.48550\/arxiv\./i.test(item.canonicalDoi)
                                    ? item.canonicalDoi
                                    : undefined
                                  : item.canonicalDoi || item.inputDoi;
                              return shownDoi ? ` · DOI: ${shownDoi}` : "";
                            })()}
                        </p>
                      </div>
                    </div>

                    {item.issues.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {item.issues.map((issue, idx) => (
                          <li
                            key={idx}
                            className={`rounded-lg px-3 py-2 text-xs leading-5 ${
                              issue.severity === "error"
                                ? "bg-red-50 text-red-800"
                                : issue.severity === "warning"
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-indigo-50 text-indigo-800"
                            }`}
                          >
                            <span className="font-mono font-semibold mr-1.5">[{issue.code}]</span>
                            {zh ? zhIssueMessage(issue) : issue.message}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cleaned BibTeX Export */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  {zh ? "清理并修复后的 BibTeX 输出" : "Cleaned & Repaired BibTeX Output"}
                </h2>
                <p className="text-xs text-slate-500">
                  {zh
                    ? "已撤稿条目会被注释标记，缩写加上花括号保护，arXiv 预印本升级为正式发表版本。"
                    : "Retracted entries neutralized, acronyms brace-protected, arXiv preprints upgraded."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyCleaned}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? (zh ? "已复制" : "Copied") : zh ? "复制清理后的 .bib" : "Copy Cleaned .bib"}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBib}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  {zh ? "下载 .bib" : "Download .bib"}
                </button>
              </div>
            </div>
            <pre className="mt-4 max-h-96 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100">
              <code>{cleanedBibtex}</code>
            </pre>
          </div>

          {/* Result handoff: summary + VS Code/Cursor batch workflow + bundle / Pro */}
          {zh ? (
            <ZhProductCard
              product="citecheck"
              summary={`已检查 ${summary.total} 条文献：${summary.retracted} 条已撤稿，${summary.hallucinated} 条 DOI 无法核实或为 404，${summary.verified} 条核实无误${[
                summary.upgraded ? `${summary.upgraded} 条 arXiv 已升级为正式发表版本` : "",
                summary.formatting ? `${summary.formatting} 条需要格式修正` : "",
              ].filter(Boolean).map((part) => `，${part}`).join("")}。`}
            />
          ) : (
          <ResultHandoffCard
            accent="cite"
            summary={`Audited ${summary.total} ${summary.total === 1 ? "entry" : "entries"}: ${summary.retracted} retracted, ${summary.hallucinated} unverified/404 ${summary.hallucinated === 1 ? "DOI" : "DOIs"}, ${summary.verified} verified clean${[
              summary.upgraded ? `${summary.upgraded} arXiv → published` : "",
              summary.formatting ? `${summary.formatting} formatting ${summary.formatting === 1 ? "fix" : "fixes"}` : "",
            ].filter(Boolean).map((part) => `, ${part}`).join("")}.`}
            workflowLabel="Browser extension"
            workflowTitle="Audit citations inside Google Scholar, arXiv, IEEE Xplore & Overleaf"
            workflowLinkLabel="Get CiteGuard from GitHub Releases"
            editorHref="https://github.com/hakuitachi/citeguard/releases/latest?utm_source=citeflow&utm_medium=tool_result"
            editorName="CiteGuard"
            editorDescription="CiteGuard is a browser extension for Chrome, Firefox, and Edge, installed from its GitHub releases. It extracts and cleans BibTeX on those sites, flags retractions and unverified DOIs, and upgrades arXiv preprints to the published version, locally in your browser."
            paidDescription="CiteGuard Pro adds one-click citation audits inside Google Scholar, arXiv, IEEE Xplore, and Overleaf. The $59 bundle contains eight downloadable academic templates and workbooks. It does not include Pro extension licenses."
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
        </div>
      )}

      {/* CiteGuard Extension CTA */}
      <div className="rounded-2xl border border-cite-600/25 bg-cite-50 p-6 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-cite-700 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
              {zh ? "CiteGuard 浏览器扩展" : "CiteGuard Browser Extension"}
            </span>
            <h2 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900">
              {zh ? "直接在 Google Scholar、arXiv、IEEE Xplore 和 Overleaf 中检查引用" : "Audit citations directly inside Google Scholar, arXiv, IEEE Xplore & Overleaf"}
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              {zh ? (
                <>
                  不用手动复制粘贴。CiteGuard 直接在浏览器里显示撤稿标记、虚构 DOI 提醒，并导出核实过的 BibTeX。单篇文献检查免费；Pro 为{" "}
                  <strong className="font-semibold text-slate-900">$15 买断</strong>（或 $29/年），通过 Creem 许可证密钥激活。
                </>
              ) : (
                <>
                  Skip manual copy-pasting. CiteGuard adds 1-click retraction badges, fake DOI alerts,
                  and verified BibTeX export right inside your browser. Free for single papers; Pro is{" "}
                  <strong className="font-semibold text-slate-900">$15 lifetime</strong> (or $29/yr) via
                  Creem License Key.
                </>
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={EXTENSIONS.citeguard.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-cite-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cite-800"
            >
              {zh ? "免费安装 CiteGuard" : "Install CiteGuard Free"}
              <ExternalLink className="h-4 w-4" />
            </a>
            <ProUpgradeButton
              extensionKey="citeguard"
              label={zh ? "购买 Pro（$15 买断）" : "Get Pro ($15 Lifetime)"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cite-700/30 bg-white px-4 py-2.5 text-sm font-semibold text-cite-800 hover:bg-cite-100/50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
