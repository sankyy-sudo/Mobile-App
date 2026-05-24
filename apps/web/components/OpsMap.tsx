"use client";

import { Navigation, ShieldAlert } from "lucide-react";

export function OpsMap({ activeRides = 243 }: { activeRides?: number }) {
  return (
    <section className="relative min-h-[430px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="absolute inset-0 map-grid bg-[#eef7f4]" />
      <div className="absolute left-[18%] top-[28%] h-3 w-3 rounded-full bg-movex-mint shadow-[0_0_0_8px_rgba(0,184,148,.14)]" />
      <div className="absolute left-[62%] top-[36%] h-3 w-3 rounded-full bg-movex-sky shadow-[0_0_0_8px_rgba(58,174,216,.14)]" />
      <div className="absolute left-[44%] top-[66%] h-3 w-3 rounded-full bg-movex-coral shadow-[0_0_0_8px_rgba(255,107,95,.16)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 430" fill="none">
        <path d="M105 322 C 250 220, 292 310, 410 206 S 650 76, 786 188" stroke="#00B894" strokeWidth="8" strokeLinecap="round" />
        <path d="M134 112 C 260 168, 348 90, 496 154 S 628 302, 792 280" stroke="#3AAED8" strokeWidth="4" strokeDasharray="12 12" strokeLinecap="round" />
      </svg>
      <div className="absolute left-5 top-5 rounded-lg bg-white/95 p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Live Ops</p>
        <p className="mt-1 text-lg font-semibold">{activeRides} rides moving</p>
      </div>
      <div className="absolute bottom-5 right-5 flex gap-2">
        <button className="rounded-md bg-slate-950 p-3 text-white" aria-label="Navigate">
          <Navigation className="h-5 w-5" />
        </button>
        <button className="rounded-md bg-movex-coral p-3 text-white" aria-label="Emergency alerts">
          <ShieldAlert className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
