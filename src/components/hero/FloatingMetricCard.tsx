"use client";

import { ReactNode } from "react";
import Counter from "@/components/ui/Counter";

export default function FloatingMetricCard({
  icon,
  value,
  suffix = "",
  prefix = "",
  label,
  className = "",
  delay = 0,
}: {
  icon: ReactNode;
  value?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={`animate-float absolute z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-card/95 px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-xl ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-blue-500">
        {icon}
      </div>
      <div>
        {value !== undefined ? (
          <p className="text-sm font-bold text-white">
            <Counter value={value} prefix={prefix} suffix={suffix} />
          </p>
        ) : (
          <p className="flex items-center gap-1.5 text-sm font-bold text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </p>
        )}
        <p className="text-[11px] text-slate-400">{label}</p>
      </div>
    </div>
  );
}
