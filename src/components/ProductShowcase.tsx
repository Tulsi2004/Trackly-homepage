"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import DashboardFrame from "@/components/ui/DashboardFrame";
import Counter from "@/components/ui/Counter";
import BarChart from "@/components/ui/charts/BarChart";
import AreaChart from "@/components/ui/charts/AreaChart";
import RadialGauge from "@/components/ui/charts/RadialGauge";
import DonutChart from "@/components/ui/charts/DonutChart";

const ATTENDANCE = [
  { name: "Maya Patel", initials: "MP", status: "Clocked in", time: "08:58 AM", color: "#34d399" },
  { name: "Leo Fischer", initials: "LF", status: "On break", time: "10:42 AM", color: "#fbbf24" },
  { name: "Sofia Reyes", initials: "SR", status: "Clocked in", time: "09:03 AM", color: "#34d399" },
  { name: "Noah Kim", initials: "NK", status: "Clocked out", time: "06:15 PM", color: "#94a3b8" },
];

const RANKINGS = [
  { name: "Sofia Reyes", score: 97 },
  { name: "Maya Patel", score: 91 },
  { name: "Daniel Ortiz", score: 86 },
  { name: "Leo Fischer", score: 79 },
];

const TABS = [
  {
    key: "productivity",
    label: "Productivity Dashboard",
    render: () => (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Team Productivity</p>
            <p className="text-sm font-semibold text-white">Last 30 Days</p>
          </div>
          <RadialGauge value={88} label="Score" size={80} thickness={8} />
        </div>
        <div>
          <p className="mb-2 text-xs text-slate-400">Productive vs. Idle Time</p>
          <div className="h-28">
            <AreaChart data={[40, 55, 48, 62, 70, 66, 78, 82, 76, 90, 85, 94]} stroke="#22d3ee" />
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "time",
    label: "Time Tracking Dashboard",
    render: () => (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">Today&apos;s Attendance</p>
          <p className="text-xs font-semibold text-emerald-400">
            <Counter value={142} suffix=" clocked in" />
          </p>
        </div>
        <ul className="space-y-3">
          {ATTENDANCE.map((a) => (
            <li
              key={a.name}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-blue-500 text-xs font-semibold text-white">
                  {a.initials}
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{a.name}</p>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{ color: a.color, backgroundColor: `${a.color}1a` }}
              >
                {a.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    key: "team",
    label: "Team Analytics Dashboard",
    render: () => (
      <div className="space-y-6">
        <p className="text-xs text-slate-400">Department Distribution</p>
        <DonutChart
          size={128}
          thickness={16}
          data={[
            { label: "Engineering", value: 42, color: "#6366f1" },
            { label: "Marketing", value: 24, color: "#22d3ee" },
            { label: "Support", value: 18, color: "#818cf8" },
            { label: "Operations", value: 16, color: "#a78bfa" },
          ]}
        />
        <div>
          <p className="mb-2 text-xs text-slate-400">Team Comparison</p>
          <div className="h-24">
            <BarChart
              data={[
                { label: "Eng", value: 88 },
                { label: "Mkt", value: 74 },
                { label: "Sup", value: 91 },
                { label: "Ops", value: 68 },
              ]}
              barClassName="bg-linear-to-t from-blue-500 to-cyan-400"
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "reports",
    label: "Employee Reports",
    render: () => (
      <div className="space-y-5">
        <p className="text-xs text-slate-400">Top Performers This Month</p>
        <ul className="space-y-4">
          {RANKINGS.map((r, i) => (
            <li key={r.name}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-white">
                  {i + 1}. {r.name}
                </span>
                <span className="text-slate-400">{r.score}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.score}%` }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.9, delay: i * 0.08 }}
                  className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    key: "insights",
    label: "Workforce Insights",
    render: () => (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Avg. Focus Time</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={6} suffix=".2h" decimals={0} />
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-slate-400">Idle Time</p>
            <p className="mt-1 text-2xl font-bold text-white">
              <Counter value={38} suffix="m" />
            </p>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs text-slate-400">Workforce Activity Trend</p>
          <div className="h-28">
            <AreaChart data={[52, 60, 58, 65, 70, 68, 74, 80, 77, 85, 90, 88]} stroke="#a78bfa" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Product Tour"
          title="A closer look at Trackly"
          description="Every dashboard you need to understand workforce productivity, at a glance."
        />

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-wrap justify-center gap-2">
            {TABS.map((tab, i) => (
              <button
                key={tab.key}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === i
                    ? "bg-linear-to-r from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-600/30"
                    : "border border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative mt-10">
            <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
            <DashboardFrame
              title={TABS[active].label}
              className="mx-auto max-w-xl"
            >
              {TABS[active].render()}
            </DashboardFrame>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
