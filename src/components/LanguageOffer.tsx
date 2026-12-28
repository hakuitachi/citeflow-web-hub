"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Languages } from "lucide-react";

/**
 * Language switch shown on the English tool pages. The link keeps the current
 * query string (utm_source, cf_internal). Visitors whose browser prefers Chinese
 * see a short Chinese hint, because autoresearch.me sends no cross-site referrer
 * and its Chinese and English pages use the same utm_source.
 */
export function LanguageOffer({ zhHref }: { zhHref: string }) {
  const [href, setHref] = useState(zhHref);
  const [prefersZh, setPrefersZh] = useState(false);

  useEffect(() => {
    setHref(zhHref + window.location.search);
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    setPrefersZh(langs.some((l) => /^zh\b/i.test(l || "")));
  }, [zhHref]);

  return (
    <div
      data-testid="language-offer"
      className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm ${
        prefersZh ? "border-slate-300 bg-white shadow-sm" : "border-slate-200 bg-white/60"
      }`}
    >
      <span className="inline-flex items-center gap-2 text-slate-600">
        <Languages className="h-4 w-4 text-slate-500" aria-hidden="true" />
        {prefersZh ? (
          <span lang="zh-CN">此工具提供中文界面和使用说明。</span>
        ) : (
          <span>Language / 语言</span>
        )}
      </span>
      <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
        <span aria-current="true" className="rounded-md bg-slate-900 px-2.5 py-1 text-white">
          English
        </span>
        <Link href={href} hrefLang="zh-CN" lang="zh-CN" className="rounded-md px-2.5 py-1 text-slate-700 hover:bg-white">
          中文
        </Link>
      </span>
    </div>
  );
}

export function ZhLanguageBar({ enHref }: { enHref: string }) {
  const [href, setHref] = useState(enHref);
  useEffect(() => {
    setHref(enHref + window.location.search);
    const prev = document.documentElement.lang;
    document.documentElement.lang = "zh-CN";
    return () => {
      document.documentElement.lang = prev;
    };
  }, [enHref]);

  return (
    <div
      lang="zh-CN"
      data-testid="zh-language-bar"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/60 px-4 py-2.5 text-sm"
    >
      <span className="inline-flex items-center gap-2 text-slate-600">
        <Languages className="h-4 w-4 text-slate-500" aria-hidden="true" />
        <span>语言 / Language</span>
      </span>
      <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
        <Link href={href} hrefLang="en" lang="en" className="rounded-md px-2.5 py-1 text-slate-700 hover:bg-white">
          English
        </Link>
        <span aria-current="true" lang="zh-CN" className="rounded-md bg-slate-900 px-2.5 py-1 text-white">
          中文
        </span>
      </span>
    </div>
  );
}
