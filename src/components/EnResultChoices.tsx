import { ArrowRight, CheckCircle2, ExternalLink, Globe, SquareCode } from "lucide-react";

type ToolKey = "bibtex" | "csv";

interface Choice {
  browser: {
    name: string;
    title: string;
    description: string;
    free: string;
    pro: string;
    href: string;
    label: string;
  };
  editor: {
    name: string;
    title: string;
    description: string;
    free: string;
    pro: string;
    href: string;
    label: string;
    price: string;
  };
}

/**
 * Editor-extension facts come from the Draft & Ledger product pages
 * (draftledger.store/products/citecheck-bibtex and /products/booktabs-studio).
 */
const CHOICES: Record<ToolKey, Choice> = {
  bibtex: {
    browser: {
      name: "CiteGuard",
      title: "Check citations while you browse",
      description:
        "For Chrome, Firefox, and Edge, installed from GitHub Releases. Works inside Google Scholar, arXiv, IEEE Xplore, and Overleaf: it extracts and cleans BibTeX, flags retractions and unverified DOIs, and upgrades arXiv preprints to the published version.",
      free: "Single-paper BibTeX extraction and copy; live DOI and retraction checks up to 10/day.",
      pro: "$15 lifetime or $29/year.",
      href: "https://github.com/hakuitachi/citeguard/releases/latest?utm_source=citeflow&utm_medium=tool_result",
      label: "Get CiteGuard",
    },
    editor: {
      name: "CiteCheck for BibTeX",
      title: "Check .bib files inside your editor",
      description:
        "For VS Code, Cursor, Windsurf, and other VS Code-compatible editors, installed from Open VSX. Open a .bib file and run an offline hygiene check or verify DOIs online against Crossref.",
      free: "Unlimited offline .bib hygiene checks, plus online Crossref DOI verification for the first 30 entries of the active .bib file. No account needed.",
      pro: "Unlimited online DOI checks with Crossref + OpenAlex, workspace-wide .bib scans, retraction and withdrawal alerts, arXiv-to-published detection, backup-first fixes, and report export. Up to 3 devices.",
      href: "https://draftledger.store/products/citecheck-bibtex?utm_source=citeflow&utm_medium=tool_result",
      label: "View CiteCheck for BibTeX",
      price: "$15 one-time",
    },
  },
  csv: {
    browser: {
      name: "TeXClip",
      title: "Export tables straight from AI chats",
      description:
        "For Chrome, Firefox, and Edge, installed from GitHub Releases. Exports ChatGPT, Claude, DeepSeek, and Perplexity answers, including Markdown tables, to LaTeX with booktabs tables and to editable Word documents, locally in your browser.",
      free: "Unlimited single-message Markdown and LaTeX copy; up to 3 single-message .docx/.tex file exports per day.",
      pro: "$15 lifetime, exports full conversations.",
      href: "https://github.com/hakuitachi/texclip/releases/latest?utm_source=citeflow&utm_medium=tool_result",
      label: "Get TeXClip",
    },
    editor: {
      name: "Booktabs Studio",
      title: "Build booktabs tables inside your editor",
      description:
        "For VS Code, Cursor, and other Open VSX editors. Converts local CSV, TSV, Markdown, and JSON table files into booktabs LaTeX and formats an existing LaTeX tabular. Processing stays on your machine.",
      free: "Unlimited local conversion of CSV, TSV, Markdown, and JSON to booktabs LaTeX, plus formatting and aligning a LaTeX tabular.",
      pro: "Best and second-best highlighting for ablation tables, multi-column siunitx decimal alignment, workspace table audit, and batch folder export. Up to 3 devices.",
      href: "https://draftledger.store/products/booktabs-studio?utm_source=citeflow&utm_medium=tool_result",
      label: "View Booktabs Studio",
      price: "$19 one-time",
    },
  },
};

const ACCENTS = {
  bibtex: {
    border: "border-cite-600/25",
    header: "from-cite-50/80",
    badge: "bg-cite-100 text-cite-800",
    chip: "bg-cite-50 text-cite-800 border-cite-600/25",
    btn: "bg-cite-700 hover:bg-cite-800",
    icon: "text-cite-700",
  },
  csv: {
    border: "border-tex-600/25",
    header: "from-tex-50/80",
    badge: "bg-tex-100 text-tex-800",
    chip: "bg-tex-50 text-tex-800 border-tex-600/25",
    btn: "bg-tex-700 hover:bg-tex-800",
    icon: "text-tex-700",
  },
} as const;

/** English result handoff: one browser-extension option and one editor-extension option, one link each. */
export function EnResultChoices({ tool, summary }: { tool: ToolKey; summary: string }) {
  const c = CHOICES[tool];
  const a = ACCENTS[tool];
  return (
    <section
      aria-label="Next steps for this result"
      data-testid="en-result-choices"
      className={`overflow-hidden rounded-2xl border ${a.border} bg-white shadow-sm`}
    >
      <div className={`flex flex-col gap-2 border-b border-slate-200 bg-gradient-to-r ${a.header} via-white to-white px-5 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6`}>
        <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${a.badge}`}>
          <CheckCircle2 className="h-3.5 w-3.5" />
          Result ready
        </span>
        <p className="text-sm font-semibold leading-6 text-slate-900" data-testid="result-handoff-summary">
          {summary}
        </p>
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <h2 className="text-base font-bold tracking-tight text-slate-900">Keep going: browser extension or editor extension</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Both are separate extensions with a free version. Pick the one that matches where you work.
        </p>
      </div>

      <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-2">
        {/* Browser extension */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5" data-testid="choice-browser">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              Browser extension
            </span>
            <span className="text-xs font-semibold text-slate-500">{c.browser.name}</span>
          </div>
          <h3 className="mt-3 text-base font-bold tracking-tight text-slate-900">{c.browser.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">{c.browser.description}</p>
          <dl className="mt-3 space-y-1.5 text-xs leading-5 text-slate-700">
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-slate-900">Free</dt>
              <dd>{c.browser.free}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-slate-900">Pro</dt>
              <dd>{c.browser.pro}</dd>
            </div>
          </dl>
          <div className="mt-auto pt-4">
            <a
              href={c.browser.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
            >
              {c.browser.label}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Editor extension */}
        <div className={`flex flex-col rounded-xl border ${a.border} bg-white p-4 sm:p-5`} data-testid="choice-editor">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${a.chip}`}>
              <SquareCode className="h-3.5 w-3.5" aria-hidden="true" />
              Editor extension · VS Code / Cursor
            </span>
            <span className="text-xs font-semibold text-slate-500">{c.editor.name}</span>
          </div>
          <h3 className="mt-3 text-base font-bold tracking-tight text-slate-900">{c.editor.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">{c.editor.description}</p>
          <dl className="mt-3 space-y-1.5 text-xs leading-5 text-slate-700">
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-slate-900">Free</dt>
              <dd>{c.editor.free}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-slate-900">Pro</dt>
              <dd>
                <span className="font-semibold text-slate-900">{c.editor.price}</span> · {c.editor.pro}
              </dd>
            </div>
          </dl>
          <div className="mt-auto pt-4">
            <a
              href={c.editor.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition sm:w-auto ${a.btn}`}
            >
              {c.editor.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <p className="mt-1.5 text-[11px] text-slate-500">Product page on Draft &amp; Ledger. Free install or Pro {c.editor.price}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
