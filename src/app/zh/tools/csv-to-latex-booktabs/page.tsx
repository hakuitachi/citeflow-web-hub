import type { Metadata } from "next";
import Link from "next/link";
import { Table2 } from "lucide-react";
import { CsvToLatexTool } from "@/components/CsvToLatexTool";
import { ZhLanguageBar } from "@/components/LanguageOffer";
import { SITE } from "@/config/site";

const EN_PATH = "/tools/csv-to-latex-booktabs";
const ZH_PATH = "/zh/tools/csv-to-latex-booktabs";

export const metadata: Metadata = {
  title: "免费 CSV / Excel / Markdown 转 LaTeX booktabs 表格工具 | CiteFlow Tools",
  description:
    "把 CSV、Excel、Google Sheets 或 Markdown 表格粘贴进来，在浏览器本地生成 booktabs 风格的 LaTeX 表格，支持 siunitx 小数点对齐、按列加粗最优值和次优值下划线。",
  alternates: {
    canonical: `${SITE.url}${ZH_PATH}`,
    languages: {
      en: `${SITE.url}${EN_PATH}`,
      "zh-CN": `${SITE.url}${ZH_PATH}`,
    },
  },
  openGraph: {
    title: "免费 CSV / Excel / Markdown 转 LaTeX booktabs 表格工具",
    url: `${SITE.url}${ZH_PATH}`,
    type: "website",
    locale: "zh_CN",
  },
};

const STEPS = [
  {
    title: "粘贴表格",
    body: "从 Excel 或 Google Sheets 复制单元格（得到 TSV），或粘贴 CSV、Markdown 表格。也可以先点上方的示例数据看看效果。",
  },
  {
    title: "选择格式",
    body: "选择 NeurIPS、IEEE（table*）或 ICML / ICLR 格式，并按需开启 siunitx 对齐、次优值下划线和 resizebox 缩放。",
  },
  {
    title: "设置每列的最优值",
    body: "点击数值列标签，在“最大 ↑”“最小 ↓”和“关闭”之间切换。例如延迟、参数量这类越小越好的指标选“最小 ↓”。",
  },
  {
    title: "复制或下载 LaTeX",
    body: "右侧会实时显示预览和生成的代码。复制后粘贴到 Overleaf，并在导言区加入代码上方列出的宏包。",
  },
];

const FAQS = [
  {
    q: "支持哪些输入格式？",
    a: "支持逗号分隔的 CSV、从 Excel 或 Google Sheets 复制出来的制表符分隔（TSV）文本，以及 Markdown 表格。工具会自动识别格式。",
  },
  {
    q: "NeurIPS 或 IEEE 的 booktabs 表格需要哪些宏包？",
    a: "在导言区加入 \\usepackage{booktabs}，才能使用 \\toprule、\\midrule 和 \\bottomrule。开启 siunitx 对齐时还需 \\usepackage{siunitx}；开启 resizebox 时还需 \\usepackage{graphicx}。生成代码上方会列出本次需要的宏包。",
  },
  {
    q: "表格数据会上传吗？",
    a: "不会。解析和生成 LaTeX 都在浏览器本地完成，不需要服务器。",
  },
  {
    q: "网页工具和 Booktabs Studio 有什么区别？",
    a: "本网页工具免费、无需安装，可以粘贴 CSV、TSV 或 Markdown 表格，生成 booktabs LaTeX，并支持按列加粗最优值、次优值下划线和 siunitx 对齐。Booktabs Studio 是 VS Code、Cursor 等编辑器的扩展：免费版可在编辑器中不限次数地把 CSV、TSV、Markdown 和 JSON 文件转成 booktabs LaTeX，并整理已有的 LaTeX tabular；自动标注消融实验最优和次优结果、多列 siunitx 对齐、工作区表格检查和批量导出属于 Pro（$19 一次性买断）。",
  },
];

export default function ZhCsvToLatexBooktabsPage() {
  return (
    <div lang="zh-CN" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <ZhLanguageBar enHref={EN_PATH} />

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-tex-600/25 bg-tex-50 px-3 py-1 text-xs font-semibold text-tex-800">
          <Table2 className="h-3.5 w-3.5" />
          浏览器本地运行 · NeurIPS / IEEE / ICML booktabs + siunitx
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          CSV、Excel 与 Markdown 转 LaTeX booktabs <span className="whitespace-nowrap">表格工具</span>
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          粘贴来自 CSV、Excel、Google Sheets 或 ChatGPT Markdown 的实验结果，生成可直接投稿的{" "}
          <span className="font-mono text-sm text-slate-800">booktabs</span> +{" "}
          <span className="font-mono text-sm text-slate-800">siunitx</span> LaTeX 表格，自动按列加粗最优值，并可为次优值加下划线。
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          表格做好后，如果还要检查参考文献里有没有撤稿论文或虚构 DOI，可以使用{" "}
          <Link
            href="/zh/tools/bibtex-retraction-auditor"
            className="whitespace-nowrap font-semibold text-tex-700 underline decoration-tex-700/30 underline-offset-2 hover:decoration-tex-700"
          >
            BibTeX 撤稿与 DOI 检查工具
          </Link>
          。
        </p>
      </div>

      <section aria-labelledby="zh-how-csv" className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 id="zh-how-csv" className="text-base font-bold tracking-tight text-slate-900">
          使用说明
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tex-700 text-xs font-bold text-white">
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
        <CsvToLatexTool locale="zh" />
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
