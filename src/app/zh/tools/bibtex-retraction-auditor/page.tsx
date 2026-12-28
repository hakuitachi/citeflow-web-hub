import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BibtexAuditorTool } from "@/components/BibtexAuditorTool";
import { ZhLanguageBar } from "@/components/LanguageOffer";
import { SITE } from "@/config/site";

const EN_PATH = "/tools/bibtex-retraction-auditor";
const ZH_PATH = "/zh/tools/bibtex-retraction-auditor";

export const metadata: Metadata = {
  title: "免费 BibTeX 撤稿与 DOI 检查工具（Crossref + OpenAlex）| CiteFlow Tools",
  description:
    "在浏览器本地检查 BibTeX 参考文献：找出已撤稿论文、AI 虚构的 DOI，把已正式发表的 arXiv 预印本升级为期刊版本，并保护标题中的缩写大小写。",
  alternates: {
    canonical: `${SITE.url}${ZH_PATH}`,
    languages: {
      en: `${SITE.url}${EN_PATH}`,
      "zh-CN": `${SITE.url}${ZH_PATH}`,
    },
  },
  openGraph: {
    title: "免费 BibTeX 撤稿与 DOI 检查工具（Crossref + OpenAlex）",
    url: `${SITE.url}${ZH_PATH}`,
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og/bibtex-retraction-auditor.png", width: 1200, height: 630, alt: "BibTeX 撤稿与 DOI 检查工具", type: "image/png" }],
  },
};

const STEPS = [
  {
    title: "粘贴参考文献",
    body: "把 references.bib 的内容粘贴到输入框，也可以每行粘贴一个 DOI 或 arXiv 编号。想先看看效果，可以点“载入 5 条示例”。",
  },
  {
    title: "开始检查",
    body: "点击“开始检查撤稿与 DOI”。浏览器会直接查询公开的 Crossref 和 OpenAlex 数据，逐条给出结果。",
  },
  {
    title: "查看并处理结果",
    body: "红色表示已撤稿，粉色表示 DOI 无法核实或为 404，紫色表示 arXiv 预印本已有正式发表版本，黄色表示格式需要修正。",
  },
  {
    title: "导出清理后的 .bib",
    body: "在“清理并修复后的 BibTeX 输出”中复制或下载 .bib。原有引用键保持不变，\\cite{} 命令仍可正常编译。",
  },
];

const FAQS = [
  {
    q: "这个工具会检查哪些问题？",
    a: "它会逐条核对 DOI 或标题，标出已撤稿论文、无法解析的 DOI（常见于 AI 生成的虚构文献）、已有正式发表版本的 arXiv 预印本，以及标题中未加花括号保护的缩写。",
  },
  {
    q: "我的论文或 references.bib 会上传到服务器吗？",
    a: "不会。解析和格式整理都在浏览器标签页内完成。在线核对时，浏览器只把单条文献的 DOI 或标题发送给公开的 Crossref 和 OpenAlex 接口，CiteFlow 没有后端存储你的参考文献。",
  },
  {
    q: "检查结果一定准确吗？",
    a: "不一定。Crossref 或 OpenAlex 的元数据可能滞后或格式不同，自动检查可能出现误报或漏报。投稿前请点开结果中的来源，人工确认被标记的条目。",
  },
  {
    q: "网页工具和 CiteCheck for BibTeX 有什么区别？",
    a: "本网页工具免费、无需安装，适合手动粘贴检查单个 .bib 文件，并且会直接标出撤稿。CiteCheck for BibTeX 是 VS Code、Cursor 等编辑器的扩展：免费版提供不限次数的离线 .bib 规范检查，以及当前文件前 30 条的在线 Crossref DOI 核对；撤稿提醒、OpenAlex 交叉验证等功能属于 Pro（$15 一次性买断）。",
  },
];

export default function ZhBibtexAuditorPage() {
  return (
    <div lang="zh-CN" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <ZhLanguageBar enHref={EN_PATH} />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cite-600/25 bg-cite-50 px-3 py-1 text-xs font-semibold text-cite-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          浏览器本地运行 · 实时查询 Crossref + OpenAlex
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          BibTeX 撤稿与 DOI <span className="whitespace-nowrap">检查工具</span>
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          投稿 IEEE、ACM、NeurIPS 或 Springer 之前，检查参考文献中的已撤稿论文、AI 虚构的 404 DOI、已有正式版本的 arXiv 预印本，以及未加花括号的标题缩写。
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          如果同一篇稿件还有从 Excel 或 Google Sheets 粘贴的实验结果表，可以先用{" "}
          <Link
            href="/zh/tools/csv-to-latex-booktabs"
            className="font-semibold text-cite-700 underline decoration-cite-700/30 underline-offset-2 hover:decoration-cite-700"
          >
            CSV 转 LaTeX booktabs 表格工具
          </Link>{" "}
          转换后再编译。
        </p>
      </div>

      <section aria-labelledby="zh-how-bib" className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 id="zh-how-bib" className="text-base font-bold tracking-tight text-slate-900">
          使用说明
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cite-700 text-xs font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-8">
        <BibtexAuditorTool locale="zh" />
      </div>

      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">常见问题</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-slate-900">{f.q}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
