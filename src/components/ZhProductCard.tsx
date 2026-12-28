import { CheckCircle2, ExternalLink } from "lucide-react";

type ProductKey = "citecheck" | "booktabs";

interface ProductInfo {
  name: string;
  kind: string;
  href: string;
  price: string;
  intro: string;
  free: string[];
  pro: string[];
  cta: string;
  accent: "cite" | "tex";
}

/**
 * Product facts are taken from the live Draft & Ledger product pages
 * (draftledger.store/products/citecheck-bibtex and /products/booktabs-studio), checked 2026-12-28.
 */
const PRODUCTS: Record<ProductKey, ProductInfo> = {
  citecheck: {
    name: "CiteCheck for BibTeX",
    kind: "VS Code / Cursor 扩展 · Draft & Ledger",
    href: "https://draftledger.store/products/citecheck-bibtex?utm_source=citeflow&utm_medium=tool_result_zh",
    price: "$15 一次性买断",
    intro:
      "如果你在 VS Code、Cursor 或 Windsurf 里写论文，CiteCheck for BibTeX 可以直接在编辑器中打开 .bib 文件检查参考文献，不用来回复制粘贴。",
    free: [
      "免费安装，无需账号",
      "离线 .bib 规范检查不限次数：重复引用键、重复 DOI、相似标题、缺少必填字段、花括号不配对、占位符等",
      "在线 Crossref DOI 核对：当前 .bib 文件的前 30 条",
    ],
    pro: [
      "在线 DOI 核对不限条数，并用 Crossref + OpenAlex 交叉验证",
      "扫描工作区中的全部 .bib 文件",
      "撤稿或撤回提醒",
      "识别已有正式发表版本的 arXiv 预印本",
      "先备份再修复，并导出 Markdown / JSON 核查报告",
      "最多可在 3 台设备上激活",
    ],
    cta: "查看 CiteCheck for BibTeX",
    accent: "cite",
  },
  booktabs: {
    name: "Booktabs Studio",
    kind: "VS Code / Cursor 扩展 · Draft & Ledger",
    href: "https://draftledger.store/products/booktabs-studio?utm_source=citeflow&utm_medium=tool_result_zh",
    price: "$19 一次性买断",
    intro:
      "如果你在 VS Code 或 Cursor 里写论文，Booktabs Studio 可以在编辑器中把本地的 CSV、TSV、Markdown 和 JSON 表格文件转换成 booktabs LaTeX 表格，并整理已有的 LaTeX tabular。转换在本地完成。",
    free: [
      "免费安装",
      "CSV / TSV / Markdown / JSON 转 booktabs LaTeX，本地使用不限次数",
      "整理并对齐 LaTeX tabular，可选把旧式 \\hline 换成 booktabs 横线",
    ],
    pro: [
      "消融实验表自动标出最优（加粗）和次优（下划线）结果",
      "多列 siunitx 小数点对齐",
      "检查整个工作区 .tex 中的表格排版问题",
      "按文件夹批量导出，并生成 Markdown / JSON 检查报告",
      "最多可在 3 台设备上激活",
    ],
    cta: "查看 Booktabs Studio",
    accent: "tex",
  },
};

const ACCENTS = {
  cite: {
    border: "border-cite-600/25",
    header: "from-cite-50/80",
    badge: "bg-cite-100 text-cite-800",
    btn: "bg-cite-700 hover:bg-cite-800",
    link: "text-cite-700",
  },
  tex: {
    border: "border-tex-600/25",
    header: "from-tex-50/80",
    badge: "bg-tex-100 text-tex-800",
    btn: "bg-tex-700 hover:bg-tex-800",
    link: "text-tex-700",
  },
} as const;

export function ZhProductCard({ product, summary }: { product: ProductKey; summary: string }) {
  const p = PRODUCTS[product];
  const a = ACCENTS[p.accent];
  return (
    <section
      lang="zh-CN"
      aria-label={`本次结果的下一步：${p.name}`}
      data-testid="zh-product-card"
      className={`overflow-hidden rounded-2xl border ${a.border} bg-white shadow-sm`}
    >
      <div
        className={`flex flex-col gap-2 border-b border-slate-200 bg-gradient-to-r ${a.header} via-white to-white px-5 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6`}
      >
        <span
          className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${a.badge}`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          结果已生成
        </span>
        <p className="text-sm font-semibold leading-6 text-slate-900" data-testid="zh-result-summary">
          {summary}
        </p>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{p.kind}</p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
              在编辑器里继续处理：{p.name}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">{p.intro}</p>
          </div>
          <div className="shrink-0">
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition sm:w-auto ${a.btn}`}
            >
              {p.cta}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <p className="mt-1.5 text-center text-[11px] text-slate-500 sm:text-right">
              免费安装 · Pro {p.price}
            </p>
            <p className="mt-1 text-center text-[11px] leading-4 text-slate-500 sm:text-right" data-testid="zh-product-language-note">
              插件目前为英文界面，商品页以英文为主
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="text-sm font-semibold text-slate-900">免费版</h4>
            <ul className="mt-2 space-y-1.5 text-xs leading-5 text-slate-700">
              {p.free.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`rounded-xl border ${a.border} bg-white p-4`}>
            <h4 className="text-sm font-semibold text-slate-900">
              Pro · {p.price}
              <span className="ml-1.5 text-xs font-normal text-slate-500">无订阅</span>
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs leading-5 text-slate-700">
              {p.pro.map((f) => (
                <li key={f} className="flex gap-2">
                  <CheckCircle2 aria-hidden="true" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${a.link}`} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-slate-500">
          本网页工具本身免费，无需安装。{p.name} 是单独的编辑器扩展；许可证密钥随 Creem 收据发送，Creem 可能按地区在结账时加收增值税等税费。
        </p>
      </div>
    </section>
  );
}
