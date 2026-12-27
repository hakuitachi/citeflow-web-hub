import { ArrowRight, CheckCircle2, ExternalLink, Layers } from "lucide-react";

export interface HandoffLink {
  href: string;
  label: string;
  primary?: boolean;
}

interface ResultHandoffCardProps {
  /** 1-line dynamic summary of the run that just finished. */
  summary: string;
  /** Open VSX extension page for the matching VS Code / Cursor plugin. */
  editorHref: string;
  editorName: string;
  editorDescription: string;
  paidLinks: HandoffLink[];
  paidDescription: string;
  accent: "tex" | "cite";
  workflowLabel?: string;
  workflowTitle?: string;
  workflowLinkLabel?: string;
}

const ACCENTS = {
  tex: {
    border: "border-tex-600/25",
    header: "from-tex-50/80",
    badge: "bg-tex-100 text-tex-800",
    step: "bg-tex-700",
    primaryBtn: "bg-tex-700 hover:bg-tex-800",
    secondaryBtn: "border-tex-700/30 text-tex-800 hover:bg-tex-50",
  },
  cite: {
    border: "border-cite-600/25",
    header: "from-cite-50/80",
    badge: "bg-cite-100 text-cite-800",
    step: "bg-cite-700",
    primaryBtn: "bg-cite-700 hover:bg-cite-800",
    secondaryBtn: "border-cite-700/30 text-cite-800 hover:bg-cite-100/60",
  },
} as const;

function StepBadge({ n, className }: { n: number; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${className}`}
    >
      {n}
    </span>
  );
}

/**
 * Three-part conversion handoff shown directly under a free tool result:
 * 1) one-line summary of this run, 2) VS Code / Cursor batch workflow, 3) Pro license, with the separate $59 template bundle described accurately.
 */
export function ResultHandoffCard({
  summary,
  editorHref,
  editorName,
  editorDescription,
  paidLinks,
  paidDescription,
  accent,
  workflowLabel = "Editor workflow",
  workflowTitle = "Batch-process your whole project in VS Code / Cursor",
  workflowLinkLabel,
}: ResultHandoffCardProps) {
  const a = ACCENTS[accent];
  return (
    <section
      aria-label="Next steps for this result"
      data-testid="result-handoff-card"
      className={`overflow-hidden rounded-2xl border ${a.border} bg-white shadow-sm`}
    >
      {/* Part 1: result summary */}
      <div className={`flex flex-col gap-2 border-b border-slate-200 bg-gradient-to-r ${a.header} via-white to-white px-5 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6`}>
        <span className="inline-flex w-fit shrink-0 items-center gap-2">
          <StepBadge n={1} className={a.step} />
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${a.badge}`}>
            <CheckCircle2 className="h-3.5 w-3.5" />
            Result ready
          </span>
        </span>
        <p className="text-sm font-semibold leading-6 text-slate-900" data-testid="result-handoff-summary">
          {summary}
        </p>
      </div>

      <div className="grid divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Part 2: VS Code / Cursor batch workflow */}
        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <StepBadge n={2} className={a.step} />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {workflowLabel}
            </span>
          </div>
          <h3 className="mt-2.5 flex items-start gap-2 text-base font-bold tracking-tight text-slate-900">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            {workflowTitle}
          </h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">{editorDescription}</p>
          <div className="mt-auto pt-4">
            <a
              href={editorHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold transition ${a.secondaryBtn}`}
            >
              {workflowLinkLabel ?? (editorName + " on Open VSX")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Part 3: Pro license and the separate template bundle */}
        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <StepBadge n={3} className={a.step} />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Paid options
            </span>
          </div>
          <h3 className="mt-2.5 text-base font-bold tracking-tight text-slate-900">
            Single Pro license, or the $59 academic template bundle
          </h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">{paidDescription}</p>
          <div className="mt-auto flex flex-col gap-2.5 pt-4 sm:flex-row sm:flex-wrap">
            {paidLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  link.primary
                    ? `inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition ${a.primaryBtn}`
                    : "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                }
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
