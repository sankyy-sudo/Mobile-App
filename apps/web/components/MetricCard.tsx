import type { LucideIcon } from "lucide-react";

export function MetricCard({ label, value, icon: Icon, tone }: { label: string; value: string; icon: LucideIcon; tone: string }) {
  return (
    <section className="min-h-[118px] rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:min-h-[132px] sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`shrink-0 rounded-md p-2 ${tone}`}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      </div>
      <strong className="mt-5 block text-2xl font-semibold tracking-normal text-slate-950 sm:mt-6 sm:text-3xl">{value}</strong>
    </section>
  );
}
