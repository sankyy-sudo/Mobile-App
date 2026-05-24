"use client";

import { useEffect, useMemo, useState } from "react";
import { Bike, Car, IndianRupee, Users } from "lucide-react";
import { api } from "../lib/api";
import { MetricCard } from "./MetricCard";
import { OpsMap } from "./OpsMap";

type DashboardPayload = {
  totals?: {
    users: number;
    drivers: number;
    rides: number;
    revenue: number | string;
  };
  aiInsights?: string[];
  activeRides?: unknown[];
  sosAlerts?: unknown[];
};

const fallback: Required<DashboardPayload> = {
  totals: { users: 128400, drivers: 18900, rides: 42700, revenue: "INR 82.1L" },
  aiInsights: [
    "Airport demand is rising 31% in the next hour.",
    "Increase bike incentives in Koramangala.",
    "Four rides need safety review due to route drift."
  ],
  activeRides: [],
  sosAlerts: []
};

const compact = (value: number | string) => {
  if (typeof value === "string") return value;
  if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return String(value);
};

export function DashboardClient() {
  const [data, setData] = useState<DashboardPayload>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    api
      .get("/admin/dashboard")
      .then((res) => {
        if (mounted) setData(res.data.data);
      })
      .catch(() => {
        if (mounted) setError("Live API unavailable. Showing demo-safe analytics.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const totals = useMemo(() => ({ ...fallback.totals, ...data.totals }), [data.totals]);
  const insights = data.aiInsights?.length ? data.aiInsights : fallback.aiInsights;

  return (
    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 lg:grid-cols-[1.4fr_.8fr]">
      <section className="space-y-5">
        {error ? <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p> : null}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => <div key={index} className="min-h-[118px] animate-pulse rounded-lg bg-white shadow-sm" />)
          ) : (
            <>
              <MetricCard label="Users" value={compact(totals.users)} icon={Users} tone="bg-emerald-50 text-movex-mint" />
              <MetricCard label="Drivers" value={compact(totals.drivers)} icon={Bike} tone="bg-sky-50 text-movex-sky" />
              <MetricCard label="Rides" value={compact(totals.rides)} icon={Car} tone="bg-amber-50 text-amber-600" />
              <MetricCard label="Revenue" value={compact(totals.revenue)} icon={IndianRupee} tone="bg-rose-50 text-movex-coral" />
            </>
          )}
        </div>
        <OpsMap activeRides={data.activeRides?.length ?? 243} />
      </section>

      <aside className="space-y-6">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">AI Insights</h2>
          <div className="mt-4 space-y-3">
            {insights.map((item) => (
              <p key={item} className="rounded-md border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700">{item}</p>
            ))}
          </div>
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Emergency Queue</h2>
          <div className="mt-4 space-y-3">
            {["SOS queue monitored", "Route deviation scanner active", `${data.sosAlerts?.length ?? 0} open alerts`].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-md border border-slate-100 p-3 text-sm">
                <span>{item}</span>
                <span className="h-2 w-2 rounded-full bg-movex-coral" />
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
