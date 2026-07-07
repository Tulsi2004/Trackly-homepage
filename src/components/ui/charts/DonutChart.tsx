"use client";

import { motion } from "framer-motion";

export default function DonutChart({
  data,
  size = 140,
  thickness = 18,
  className = "",
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  className?: string;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const cumulative = data.reduce<number[]>((acc, d, i) => {
    acc.push((acc[i - 1] ?? 0) + d.value);
    return acc;
  }, []);
  const stops = data.map((d, i) => {
    const start = ((cumulative[i - 1] ?? 0) / total) * 360;
    const end = (cumulative[i] / total) * 360;
    return `${d.color} ${start}deg ${end}deg`;
  });

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative shrink-0 rounded-full"
        style={{
          width: size,
          height: size,
          background: `conic-gradient(${stops.join(", ")})`,
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card"
          style={{ width: size - thickness * 2, height: size - thickness * 2 }}
        />
      </motion.div>
      <ul className="space-y-2.5">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2.5 text-sm">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span className="text-slate-300">{d.label}</span>
            <span className="font-semibold text-white">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
