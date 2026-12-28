"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type EventName = "page_view" | "tool_use" | "result_copy" | "result_download" | "purchase_click" | "extension_click";

const INTERNAL_KEY = "cf_internal";
const SESSION_KEY = "cf_session";

function readInternalFlag(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get("cf_internal") === "1") localStorage.setItem(INTERNAL_KEY, "1");
    if (q.get("cf_internal") === "0") localStorage.removeItem(INTERNAL_KEY);
    if (localStorage.getItem(INTERNAL_KEY) === "1") return true;
  } catch {
    /* storage blocked */
  }
  if (navigator.webdriver) return true;
  const h = window.location.hostname;
  if (h === "localhost" || h === "127.0.0.1") return true;
  return false;
}

function sessionContext(): { source: string; landing: string } {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    /* ignore */
  }
  let source = "direct";
  try {
    const utm = new URLSearchParams(window.location.search).get("utm_source");
    if (utm) source = utm.slice(0, 80);
    else if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== window.location.hostname) source = host;
    }
  } catch {
    /* ignore */
  }
  const ctx = { source, landing: window.location.pathname.replace(/\/+$/, "") || "/" };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(ctx));
  } catch {
    /* ignore */
  }
  return ctx;
}

export function track(event: EventName) {
  try {
    const ctx = sessionContext();
    const body = JSON.stringify({
      event,
      path: window.location.pathname,
      landing: ctx.landing,
      source: ctx.source,
      internal: readInternalFlag(),
    });
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/event", blob)) return;
    }
    fetch("/api/event", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    /* never break the page */
  }
}

function buttonLabel(el: Element): string {
  return (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
}

/**
 * First-party anonymous counters. Sends only: event name, page path, landing path,
 * visit source (utm_source or referring domain), and an internal-test flag.
 * Never sends tool input, IP, or identifiers. No cookies.
 */
export function FirstPartyAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    readInternalFlag();
    track("page_view");
  }, [pathname]);

  useEffect(() => {
    const used = new Set<string>();
    const markUse = () => {
      const p = window.location.pathname;
      if (!(p.startsWith("/tools/") || p.startsWith("/zh/tools/")) || used.has(p)) return;
      used.add(p);
      track("tool_use");
    };

    const onInput = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && (t as HTMLInputElement).type !== "file"))) markUse();
    };
    const onDrop = () => markUse();

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const link = target.closest("a[href]") as HTMLAnchorElement | null;
      if (link) {
        const href = link.href;
        if (/creem\.io\/payment\//.test(href) || /draftledger\.store\/products\//.test(href)) {
          track("purchase_click");
        } else if (/github\.com\/hakuitachi\/(citeguard|texclip)/.test(href)) {
          track("extension_click");
        }
        return;
      }
      const btn = target.closest("button");
      if (!btn) return;
      const label = buttonLabel(btn);
      const inTool = /^\/(zh\/)?tools\//.test(window.location.pathname);
      if (!inTool) return;
      if (/^(copy|copied)/.test(label) || / copy /.test(" " + label + " ") || /^(复制|已复制)/.test(label)) {
        markUse();
        track("result_copy");
      } else if (/^(download|下载)/.test(label)) {
        markUse();
        track("result_download");
      } else {
        // Any other tool control (presets, venue, run audit, options) counts as one tool use per page.
        markUse();
      }
    };

    document.addEventListener("input", onInput, true);
    document.addEventListener("drop", onDrop, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("drop", onDrop, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
