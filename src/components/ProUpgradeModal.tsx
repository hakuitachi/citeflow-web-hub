"use client";

import { useState } from "react";
import { KeyRound, Check, ExternalLink, X, ShieldCheck } from "lucide-react";
import { EXTENSIONS } from "@/config/site";

interface ProButtonProps {
  extensionKey: "citeguard" | "texclip";
  plan?: "lifetime" | "annual";
  label: string;
  className?: string;
}

export function ProUpgradeButton({
  extensionKey,
  plan = "lifetime",
  label,
  className = "",
}: ProButtonProps) {
  const [open, setOpen] = useState(false);
  const ext = EXTENSIONS[extensionKey];

  const liveCheckoutUrl =
    extensionKey === "citeguard"
      ? plan === "annual"
        ? EXTENSIONS.citeguard.creemAnnualUrl
        : EXTENSIONS.citeguard.creemLifetimeUrl
      : EXTENSIONS.texclip.creemLifetimeUrl;

  if (liveCheckoutUrl) {
    return (
      <a
        href={liveCheckoutUrl}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-modal-title"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                <KeyRound className="h-5 w-5" />
              </span>
              <div>
                <h3 id="pro-modal-title" className="text-lg font-semibold text-slate-900">
                  {ext.name} Pro License Key
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  {extensionKey === "citeguard"
                    ? "$15 Lifetime One-Time  ·  or $29/year Team/Annual"
                    : "$15 Lifetime One-Time  ·  Zero Subscription"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Pro unlocks unlimited bulk workflow directly inside your browser via a local{" "}
              <strong className="font-semibold text-slate-900">Creem License Key</strong>. Install
              the free {ext.name} extension first—free single-item checks work immediately with zero
              account required.
            </p>

            <ul className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              {ext.proFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-5 text-amber-900">
              <div className="flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="h-4 w-4 text-amber-700" />
                Creem Checkout Activation
              </div>
              <p className="mt-1">
                Direct Creem checkout link is being finalized for this release. Install the free
                extension from GitHub now—your license key activates locally inside{" "}
                <span className="font-mono">Settings → License Key</span> as soon as checkout goes
                live.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <a
                href={ext.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Install {ext.name} (GitHub)
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
