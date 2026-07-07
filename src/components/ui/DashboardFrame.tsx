import { ReactNode } from "react";

export default function DashboardFrame({
  title,
  live = true,
  children,
  className = "",
}: {
  title?: string;
  live?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-white/10 bg-card/90 shadow-2xl shadow-black/50 backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        {title && (
          <span className="text-xs font-medium text-slate-400">{title}</span>
        )}
        {live && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
