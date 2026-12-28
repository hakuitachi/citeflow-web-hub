"use client";

import { ALL_GUIDES } from "@/data/guides";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  ShieldCheck,
  FileCode2,
  Table2,
  RefreshCw,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/tools/bibtex-retraction-auditor", label: "BibTeX Auditor", icon: ShieldCheck },
  { href: "/tools/ai-latex-word-cleaner", label: "LaTeX Cleaner", icon: FileCode2 },
  { href: "/tools/csv-to-latex-booktabs", label: "Booktabs Table", icon: Table2 },
  { href: "/tools/arxiv-bibtex-upgrader", label: "arXiv Upgrader", icon: RefreshCw },
  { href: "/guides", label: `${ALL_GUIDES.length} Guides`, icon: BookOpen },
];

const NAV_LABELS_ZH: Record<string, string> = {
  "/tools/bibtex-retraction-auditor": "BibTeX 撤稿检查",
  "/tools/ai-latex-word-cleaner": "LaTeX 清理",
  "/tools/csv-to-latex-booktabs": "Booktabs 表格",
  "/tools/arxiv-bibtex-upgrader": "arXiv 升级",
};

const ZH_TOOL_PATHS = new Set(["/tools/bibtex-retraction-auditor", "/tools/csv-to-latex-booktabs"]);

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const zh = pathname === "/zh" || pathname.startsWith("/zh/");
  const links = NAV_LINKS.map((item) => ({
    ...item,
    href: zh && ZH_TOOL_PATHS.has(item.href) ? `/zh${item.href}` : item.href,
    label: zh ? NAV_LABELS_ZH[item.href] ?? (item.href === "/guides" ? `${ALL_GUIDES.length} 篇指南` : item.label) : item.label,
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold tracking-tight text-white">
            CF
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight">CiteFlow Tools</span>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500">
              CiteGuard &amp; TeXClip
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={zh ? "主导航" : "Primary"}>
          {links.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors xl:px-3 xl:text-sm ${
                  active
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4" />
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#pricing"
            className="ml-1.5 inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 xl:text-sm"
          >
            {zh ? "扩展与 Pro" : "Extensions & Pro"}
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden"
          aria-label={zh ? "打开或关闭导航菜单" : "Toggle navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#pricing"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white"
            >
              {zh ? "扩展与 Pro 价格" : "Extensions & Pro Pricing"}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
