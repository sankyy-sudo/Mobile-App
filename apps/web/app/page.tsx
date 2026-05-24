import { Activity, Bike, Car, IndianRupee, Users } from "lucide-react";
import { MetricCard } from "../components/MetricCard";
import { OpsMap } from "../components/OpsMap";

export default function MoveXDashboard() {
  return (
    <main className="min-h-screen">
      <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-normal">MoveX</h1>
            <p className="text-sm text-slate-500">AI mobility command center</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-slate-200 p-2" aria-label="Activity">
              <Activity className="h-5 w-5" />
            </button>
            <button className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Admin</button>
          </div>
        </div>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 lg:grid-cols-[1.4fr_.8fr]">
        <section className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            <MetricCard label="Users" value="128.4K" icon={Users} tone="bg-emerald-50 text-movex-mint" />
            <MetricCard label="Drivers" value="18.9K" icon={Bike} tone="bg-sky-50 text-movex-sky" />
            <MetricCard label="Rides" value="42.7K" icon={Car} tone="bg-amber-50 text-amber-600" />
            <MetricCard label="Revenue" value="INR 82.1L" icon={IndianRupee} tone="bg-rose-50 text-movex-coral" />
          </div>
          <OpsMap />
        </section>

        <aside className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">AI Insights</h2>
            <div className="mt-4 space-y-3">
              {["Airport demand is rising 31% in the next hour.", "Increase bike incentives in Koramangala.", "Four rides need safety review due to route drift."].map((item) => (
                <p key={item} className="rounded-md border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700">{item}</p>
              ))}
            </div>
          </section>
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Emergency Queue</h2>
            <div className="mt-4 space-y-3">
              {["SOS #MX-9012 - active", "Route deviation - reviewing", "Driver verification - 24 pending"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-md border border-slate-100 p-3 text-sm">
                  <span>{item}</span>
                  <span className="h-2 w-2 rounded-full bg-movex-coral" />
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
