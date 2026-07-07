"use client";

import { motion } from "framer-motion";

export default function BarChart({
  data,
  className = "",
  barClassName = "bg-linear-to-t from-indigo-500 to-blue-400",
}: {
  data: { label: string; value: number }[];
  className?: string;
  barClassName?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={`flex h-full items-end gap-2.5 ${className}`}>
      {data.map((d, i) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-full w-full items-end overflow-hidden rounded-t-md bg-white/5">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${(d.value / max) * 100}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full rounded-t-md ${barClassName}`}
            />
          </div>
          <span className="text-[10px] font-medium text-slate-500">
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
}
