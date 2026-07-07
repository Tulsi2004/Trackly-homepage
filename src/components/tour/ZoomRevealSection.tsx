"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  BarChart3,
  CalendarCheck,
  Clock,
  FileText,
  ListChecks,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const TILES = [
  { label: "Time Tracking", icon: Clock, tint: "from-indigo-500/25 to-blue-600/10" },
  { label: "Productivity", icon: TrendingUp, tint: "from-blue-500/25 to-cyan-500/10" },
  { label: "Employee Dashboard", icon: Users, tint: "from-violet-500/25 to-indigo-600/10" },
  { label: "Team Analytics", icon: BarChart3, tint: "from-indigo-500/25 to-violet-600/10" },
  { label: "Live Workforce Overview", icon: Activity, tint: "from-blue-500/30 to-indigo-600/20" },
  { label: "Reports", icon: FileText, tint: "from-cyan-500/25 to-blue-600/10" },
  { label: "Activity Logs", icon: ListChecks, tint: "from-violet-500/25 to-blue-600/10" },
  { label: "Attendance", icon: CalendarCheck, tint: "from-indigo-500/25 to-cyan-500/10" },
  { label: "Performance", icon: Target, tint: "from-blue-500/25 to-violet-600/10" },
];

const CENTER_INDEX = 4;

export default function ZoomRevealSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const centerScale = useTransform(scrollYProgress, [0, 0.6], [3.05, 1]);
  // Counter-scale so the center tile's icon/label render at a constant visual
  // size instead of being stretched 3x along with the enlarged tile.
  const centerContentScale = useTransform(centerScale, (s) => 1 / s);
  // Delayed until well after the overlay headline has faded, so the two
  // never overlap on screen.
  const centerContentOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);
  const othersOpacity = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);
  const othersScale = useTransform(scrollYProgress, [0.15, 0.75], [0.82, 1]);
  const gap = useTransform(scrollYProgress, [0.1, 0.7], ["0px", "10px"]);
  const radius = useTransform(scrollYProgress, [0.1, 0.7], ["0px", "16px"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const overlayY = useTransform(scrollYProgress, [0, 0.22], [0, -32]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section ref={targetRef} className="relative bg-canvas" style={{ height: "220vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          className="absolute inset-0 grid grid-cols-3 grid-rows-3"
          style={shouldReduceMotion ? { gap: "10px" } : { gap }}
        >
          {TILES.map((tile, i) => {
            const isCenter = i === CENTER_INDEX;
            return (
              <motion.div
                key={tile.label}
                className={`relative flex items-center justify-center overflow-hidden bg-card bg-linear-to-br ${tile.tint}`}
                style={
                  shouldReduceMotion
                    ? { borderRadius: "16px", zIndex: isCenter ? 20 : 10 }
                    : isCenter
                      ? { scale: centerScale, borderRadius: radius, zIndex: 20 }
                      : {
                          opacity: othersOpacity,
                          scale: othersScale,
                          borderRadius: radius,
                          zIndex: 10,
                        }
                }
              >
                <motion.div
                  className="flex flex-col items-center gap-2 px-4 text-center"
                  style={
                    shouldReduceMotion || !isCenter
                      ? undefined
                      : { scale: centerContentScale, opacity: centerContentOpacity }
                  }
                >
                  <tile.icon className="h-7 w-7 text-white/80" strokeWidth={1.5} />
                  <span className="text-sm font-semibold text-white/90">
                    {tile.label}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 z-25"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(11,15,25,0.6), transparent 70%)",
            opacity: shouldReduceMotion ? 0 : scrimOpacity,
          }}
        />
        <motion.div
          className="relative z-30 flex h-full flex-col items-center justify-center px-6 text-center"
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: overlayOpacity, y: overlayY }}
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-300 uppercase backdrop-blur">
            Platform Tour
          </span>
          <h2 className="mt-6 max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            One Platform. Every View.
          </h2>
          <p className="mt-4 max-w-lg text-balance text-slate-300">
            Keep scrolling to explore every dashboard Trackly gives your team.
          </p>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-canvas/60 via-transparent to-canvas/20" />
      </div>
    </section>
  );
}
