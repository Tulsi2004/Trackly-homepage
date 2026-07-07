"use client";

import Counter from "@/components/ui/Counter";
import DashboardFrame from "@/components/ui/DashboardFrame";
import RadialGauge from "@/components/ui/charts/RadialGauge";
import AreaChart from "@/components/ui/charts/AreaChart";
import BarChart from "@/components/ui/charts/BarChart";

const TREND = [30, 42, 38, 50, 58, 54, 70, 66, 78, 74, 86, 92];
const BARS = [
  { label: "Mon", value: 62 },
  { label: "Tue", value: 78 },
  { label: "Wed", value: 55 },
  { label: "Thu", value: 88 },
  { label: "Fri", value: 71 },
];

export default function DashboardPreview() {
  return (
    <DashboardFrame className="w-full max-w-md">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Workforce Overview</p>
            <p className="text-sm font-semibold text-white">This Week</p>
          </div>
          <RadialGauge value={92} label="Productivity" size={84} thickness={8} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Active Employees</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={156} />
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Hours Tracked</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={1240} />
            </p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-slate-400">Activity Trend</p>
          <div className="h-24">
            <AreaChart data={TREND} stroke="#818cf8" />
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-slate-400">Performance Analytics</p>
          <div className="h-20">
            <BarChart data={BARS} />
          </div>
        </div>
      </div>
    </DashboardFrame>
  );
}
