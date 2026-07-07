"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

export default function RadialGauge({
  value,
  size = 96,
  thickness = 9,
  color = "#818cf8",
  label,
  className = "",
}: {
  value: number;
  size?: number;
  thickness?: number;
  color?: string;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setProgress(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className={`relative flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${color} ${progress * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
      }}
    >
      <div
        className="absolute rounded-full bg-card"
        style={{
          width: size - thickness * 2,
          height: size - thickness * 2,
        }}
      />
      <div className="relative flex flex-col items-center">
        <span className="text-lg font-bold text-white">
          {Math.round(progress)}%
        </span>
        {label && (
          <span className="text-[10px] text-slate-400">{label}</span>
        )}
      </div>
    </div>
  );
}
