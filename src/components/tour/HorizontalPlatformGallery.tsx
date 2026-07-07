"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  Clock3,
  FileBarChart,
  LayoutDashboard,
  TrendingUp,
  Users2,
} from "lucide-react";
import DashboardFrame from "@/components/ui/DashboardFrame";
import Counter from "@/components/ui/Counter";
import AreaChart from "@/components/ui/charts/AreaChart";
import BarChart from "@/components/ui/charts/BarChart";
import RadialGauge from "@/components/ui/charts/RadialGauge";
import DonutChart from "@/components/ui/charts/DonutChart";

const CARD_VW = 42;
const GAP_VW = 4;
const PAD_VW = 8;

const SLIDES = [
  {
    key: "employee",
    label: "Employee Dashboard",
    icon: LayoutDashboard,
    render: () => (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">Individual Overview</p>
          <RadialGauge value={89} label="Focus" size={64} thickness={7} />
        </div>
        <ul className="space-y-3">
          {[
            { name: "Elena Marsh", role: "Product Design", hours: "6.4h" },
            { name: "Owen Bright", role: "Backend Engineer", hours: "7.1h" },
            { name: "Talia Nguyen", role: "Customer Success", hours: "5.8h" },
          ].map((p) => (
            <li
              key={p.name}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-white">{p.name}</p>
                <p className="text-xs text-slate-400">{p.role}</p>
              </div>
              <span className="text-sm font-semibold text-indigo-300">
                {p.hours}
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    key: "productivity",
    label: "Productivity Dashboard",
    icon: TrendingUp,
    render: () => (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Productive Time</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={87} suffix="%" />
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Idle Time</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={13} suffix="%" />
            </p>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs text-slate-400">Focus Trend</p>
          <div className="h-32">
            <AreaChart
              data={[40, 48, 44, 55, 62, 58, 68, 72, 66, 78, 82, 88]}
              stroke="#818cf8"
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "team",
    label: "Team Analytics",
    icon: Users2,
    render: () => (
      <div className="space-y-6">
        <p className="text-xs text-slate-400">Headcount by Department</p>
        <div className="flex justify-center">
          <DonutChart
            size={150}
            thickness={18}
            data={[
              { label: "Engineering", value: 38, color: "#6366f1" },
              { label: "Sales", value: 22, color: "#22d3ee" },
              { label: "Support", value: 20, color: "#818cf8" },
              { label: "Design", value: 20, color: "#a78bfa" },
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    key: "reports",
    label: "Reports",
    icon: FileBarChart,
    render: () => (
      <div className="space-y-5">
        <p className="text-xs text-slate-400">Weekly Report Summary</p>
        <div className="h-36">
          <BarChart
            data={[
              { label: "Mon", value: 74 },
              { label: "Tue", value: 82 },
              { label: "Wed", value: 69 },
              { label: "Thu", value: 90 },
              { label: "Fri", value: 77 },
            ]}
            barClassName="bg-linear-to-t from-violet-500 to-indigo-400"
          />
        </div>
        <p className="text-center text-xs text-slate-500">
          Exportable as PDF or CSV
        </p>
      </div>
    ),
  },
  {
    key: "time",
    label: "Time Tracking",
    icon: Clock3,
    render: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-white/5 bg-white/5 p-4 text-center">
          <p className="text-xs text-slate-400">Hours Logged This Week</p>
          <p className="mt-1 text-3xl font-bold text-white">
            <Counter value={186} suffix="h" />
          </p>
        </div>
        <div>
          <p className="mb-2 text-xs text-slate-400">Daily Breakdown</p>
          <div className="h-28">
            <BarChart
              data={[
                { label: "Mon", value: 7.4 },
                { label: "Tue", value: 8.1 },
                { label: "Wed", value: 6.9 },
                { label: "Thu", value: 8.6 },
                { label: "Fri", value: 7.2 },
              ]}
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "activity",
    label: "Live Activity",
    icon: Activity,
    render: () => (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">Activity Feed</p>
          <span className="flex items-center gap-1.5 text-xs text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </span>
        </div>
        <div className="h-24">
          <AreaChart
            data={[50, 58, 54, 63, 70, 66, 74, 80, 76, 85, 90, 88]}
            stroke="#a78bfa"
          />
        </div>
        <ul className="space-y-2 text-sm">
          {[
            "Maya P. started a focus session",
            "Weekly report generated for Engineering",
            "Noah K. clocked out for the day",
          ].map((event) => (
            <li key={event} className="flex items-center gap-2 text-slate-400">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              {event}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
];

const TOTAL_VW = PAD_VW * 2 + SLIDES.length * CARD_VW + (SLIDES.length - 1) * GAP_VW;
const DISTANCE_VW = TOTAL_VW - 100;

export default function HorizontalPlatformGallery() {
  const targetRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${DISTANCE_VW}vw`]);

  return (
    <section className="bg-canvas">
      {/* Mobile / tablet: native swipeable carousel. Also used at every size when reduced motion is preferred. */}
      <div
        className={`no-scrollbar flex gap-4 overflow-x-auto px-6 py-16 snap-x snap-mandatory ${shouldReduceMotion ? "" : "lg:hidden"}`}
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.key}
            className="w-[82vw] shrink-0 snap-center sm:w-[60vw] lg:w-[42vw]"
          >
            <DashboardFrame title={slide.label}>{slide.render()}</DashboardFrame>
          </div>
        ))}
      </div>

      {/* Desktop: scroll-pinned horizontal gallery */}
      <div
        ref={targetRef}
        className={`relative hidden ${shouldReduceMotion ? "" : "lg:block"}`}
        style={{ height: "300vh" }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            className="flex"
            style={{ x, gap: `${GAP_VW}vw`, paddingLeft: `${PAD_VW}vw` }}
          >
            {SLIDES.map((slide) => (
              <div
                key={slide.key}
                className="shrink-0"
                style={{ width: `${CARD_VW}vw` }}
              >
                <DashboardFrame title={slide.label}>
                  {slide.render()}
                </DashboardFrame>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
