import {
  BadgeCheck,
  Gauge,
  Globe2,
  LineChart,
  Radar,
  Rocket,
  Timer,
  TrendingUp,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Improve Team Productivity",
    description: "Spot bottlenecks early and help teams focus on high-impact work.",
  },
  {
    icon: BadgeCheck,
    title: "Increase Accountability",
    description: "Clear activity records build trust between managers and employees.",
  },
  {
    icon: Gauge,
    title: "Optimize Workforce Performance",
    description: "Benchmark output and identify what separates top performers.",
  },
  {
    icon: Globe2,
    title: "Manage Remote Teams Effectively",
    description: "Get the same visibility into distributed teams as an in-office team.",
  },
  {
    icon: Timer,
    title: "Save Managerial Time",
    description: "Cut hours of manual reporting with automated, always-up-to-date data.",
  },
  {
    icon: Radar,
    title: "Gain Real-Time Visibility",
    description: "Know what's happening across your workforce as it happens.",
  },
  {
    icon: LineChart,
    title: "Make Data-Driven Decisions",
    description: "Back every staffing and performance decision with real activity data.",
  },
  {
    icon: Rocket,
    title: "Scale Operations Efficiently",
    description: "Keep visibility and structure intact as your headcount grows.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Benefits"
          title="Why Businesses Choose Trackly"
          description="Companies of every size use Trackly to bring clarity and structure to workforce management."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, i) => (
            <Reveal
              key={benefit.title}
              delay={(i % 4) * 0.06}
              className="rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-indigo-400/30 hover:bg-card-hover"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <benefit.icon className="h-5 w-5 text-indigo-400" strokeWidth={2} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                {benefit.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
