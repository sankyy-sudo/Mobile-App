import { Activity } from "lucide-react";
import { DashboardClient } from "../components/DashboardClient";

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
      <DashboardClient />
    </main>
  );
}
