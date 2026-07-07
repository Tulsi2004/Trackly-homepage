import { BarChart3, Clock, FileBarChart, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import BarChart from "@/components/ui/charts/BarChart";
import AreaChart from "@/components/ui/charts/AreaChart";
import DonutChart from "@/components/ui/charts/DonutChart";

const STATS = [
  { icon: BarChart3, value: 94, suffix: "%", label: "Avg. Productivity Score" },
  { icon: Clock, value: 48200, label: "Hours Analyzed Monthly" },
  { icon: Users, value: 3100, suffix: "+", label: "Teams Tracked" },
  { icon: FileBarChart, value: 12500, suffix: "+", label: "Reports Generated" },
];

const WEEKLY = [
  { label: "W1", value: 68 },
  { label: "W2", value: 74 },
  { label: "W3", value: 71 },
  { label: "W4", value: 82 },
  { label: "W5", value: 79 },
  { label: "W6", value: 90 },
];

const TREND = [45, 52, 49, 60, 65, 62, 70, 75, 72, 80, 86, 91];

export default function AnalyticsPreview() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Analytics"
          title="Workforce data, visualized"
          description="Turn raw activity into clear, actionable analytics leadership can trust."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="rounded-2xl border border-white/10 bg-card p-6 text-center"
            >
              <s.icon className="mx-auto h-5 w-5 text-indigo-400" strokeWidth={2} />
              <p className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                <Counter value={s.value} suffix={s.suffix ?? ""} />
              </p>
              <p className="mt-1 text-xs text-slate-400">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-5">
          <Reveal
            delay={0.1}
            className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8 lg:col-span-3"
          >
            <h3 className="text-sm font-semibold text-white">
              Workforce Trend
            </h3>
            <p className="text-xs text-slate-400">
              Productivity index over the last 12 weeks
            </p>
            <div className="mt-6 h-48">
              <AreaChart data={TREND} stroke="#818cf8" />
            </div>
          </Reveal>

          <Reveal
            delay={0.16}
            className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8 lg:col-span-2"
          >
            <h3 className="text-sm font-semibold text-white">
              Department Insights
            </h3>
            <p className="text-xs text-slate-400">Headcount by department</p>
            <div className="mt-6 flex justify-center">
              <DonutChart
                size={148}
                thickness={18}
                data={[
                  { label: "Engineering", value: 42, color: "#6366f1" },
                  { label: "Marketing", value: 24, color: "#22d3ee" },
                  { label: "Support", value: 18, color: "#818cf8" },
                  { label: "Operations", value: 16, color: "#a78bfa" },
                ]}
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.22}
            className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="text-sm font-semibold text-white">
              Weekly Productivity
            </h3>
            <p className="text-xs text-slate-400">
              Team-wide productivity score by week
            </p>
            <div className="mt-6 h-40">
              <BarChart data={WEEKLY} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
