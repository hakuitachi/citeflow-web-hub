"use client";

import { ALL_GUIDES } from "@/data/guides";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ECOSYSTEM_TOOLS, EXTENSIONS, SITE } from "@/config/site";

export function Footer() {
  const pathname = usePathname() || "/";
  const zh = pathname === "/zh" || pathname.startsWith("/zh/");
  const bibHref = zh ? "/zh/tools/bibtex-retraction-auditor" : "/tools/bibtex-retraction-auditor";
  const csvHref = zh ? "/zh/tools/csv-to-latex-booktabs" : "/tools/csv-to-latex-booktabs";
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                CF
              </span>
              <span className="text-sm font-semibold text-slate-900">{SITE.name}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {zh ? (
                <>
                  完全在浏览器本地运行的文献检查和 AI LaTeX/Word 排版小工具，没有后端服务器，不上传论文稿件。匿名访问计数只记录访问来源、页面路径，以及复制、下载或购买按钮的点击，不存储 IP 地址、Cookie 或工具输入内容。{" "}
                </>
              ) : (
                <>
                  100% browser-local citation auditing and AI LaTeX/Word typesetting micro-tools. Zero
                  backend servers. Zero manuscript uploads.{" "}Anonymous visit counts record only the visit
                  source, page path, and copy, download, or purchase-button clicks. No IP addresses,
                  cookies, or tool input are stored.{" "}
                </>
              )}
              <Link href="/privacy" className="underline hover:text-slate-900">
                {zh ? "隐私说明" : "Privacy"}
              </Link>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {zh ? "免费小工具" : "Free Micro-Tools"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href={bibHref}
                  className="text-slate-600 hover:text-slate-900"
                >
                  {zh ? "BibTeX 撤稿与 DOI 检查" : "BibTeX & DOI Retraction Auditor"}
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/ai-latex-word-cleaner"
                  className="text-slate-600 hover:text-slate-900"
                >
                  {zh ? "AI LaTeX、Markdown 与 Word 清理（英文界面）" : "AI LaTeX, Markdown & Word Cleaner"}
                </Link>
              </li>
              <li>
                <Link
                  href={csvHref}
                  className="text-slate-600 hover:text-slate-900"
                >
                  {zh ? "CSV 与 Markdown 转 LaTeX Booktabs" : "CSV & Markdown to LaTeX Booktabs"}
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/arxiv-bibtex-upgrader"
                  className="text-slate-600 hover:text-slate-900"
                >
                  {zh ? "arXiv 批量升级为正式发表版 BibTeX（英文界面）" : "Batch arXiv to Published BibTeX Upgrader"}
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-slate-600 hover:text-slate-900">
                  {zh ? `全部 ${ALL_GUIDES.length} 篇学术与 LaTeX 指南（英文）` : `All ${ALL_GUIDES.length} Academic & LaTeX Guides`}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {zh ? "浏览器扩展" : "Browser Extensions"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={EXTENSIONS.citeguard.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900"
                >
                  CiteGuard (Chrome / Firefox / Edge)
                </a>
              </li>
              <li>
                <a
                  href={EXTENSIONS.texclip.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900"
                >
                  TeXClip (ChatGPT / Claude / Perplexity)
                </a>
              </li>
              <li>
                <Link href="/#pricing" className="text-slate-600 hover:text-slate-900">
                  {zh ? "免费版与 Pro 许可证" : "Free vs. Pro License Keys"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {zh ? "热门指南（英文）" : "Popular Guides"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/guides/check-bibtex-retracted-before-ieee-submission"
                  className="text-slate-600 hover:text-slate-900"
                >
                  Check Retracted BibTeX Before IEEE
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/detect-ai-hallucinated-dois-latex-bibliography"
                  className="text-slate-600 hover:text-slate-900"
                >
                  Detect AI-Hallucinated DOIs
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/fix-broken-latex-equations-chatgpt-to-word"
                  className="text-slate-600 hover:text-slate-900"
                >
                  Fix ChatGPT LaTeX Equations in Word
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {zh ? "相关科研工具与姊妹项目" : "Related Research Tools & Sister Projects"}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {ECOSYSTEM_TOOLS.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 transition hover:border-slate-400"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900 group-hover:underline">
                    {tool.name}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {tool.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-600">{tool.description}</p>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CiteFlow Tools. {zh ? "完全在你的浏览器本地运行。" : "Runs 100% locally in your browser."}</p>
          <p>
            {zh
              ? "公开学术元数据来自 Crossref 和 OpenAlex 接口。付款与许可证密钥由 Creem 提供。"
              : "Public scholarly metadata powered by Crossref & OpenAlex APIs. Payments & License Keys via Creem."}
          </p>
        </div>
      </div>
    </footer>
  );
}
