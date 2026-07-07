import {
  ClipboardList,
  Eye,
  Gauge,
  Globe2,
  TrendingDown,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const PROBLEMS = [
  {
    icon: Eye,
    title: "No visibility into productivity",
    description:
      "Managers can't tell who's actually productive without constant check-ins and guesswork.",
  },
  {
    icon: Gauge,
    title: "Difficulty tracking work hours",
    description:
      "Manual timesheets are inaccurate, easy to forge, and painful to reconcile every payroll cycle.",
  },
  {
    icon: Globe2,
    title: "Managing remote teams",
    description:
      "Distributed teams make it hard to know who's working, when, and on what.",
  },
  {
    icon: TrendingDown,
    title: "Lack of actionable insights",
    description:
      "Without data, performance reviews rely on impressions instead of real activity trends.",
  },
  {
    icon: ClipboardList,
    title: "Manual performance reporting",
    description:
      "Spreadsheets and status updates eat hours every week and still fall out of date instantly.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="The Problem"
          title="Managing a modern workforce shouldn't feel like guesswork"
          description="Most businesses still rely on manual processes and gut feeling to manage productivity. That leaves real problems unsolved."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROBLEMS.map((problem, i) => (
            <Reveal
              key={problem.title}
              delay={i * 0.06}
              className="group rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-white/20 hover:bg-card-hover"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10">
                <problem.icon
                  className="h-5 w-5 text-rose-400"
                  strokeWidth={2}
                />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {problem.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.2}
          className="relative mt-16 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-indigo-600/90 to-violet-600/90 p-8 text-center sm:p-12"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <h3 className="relative text-2xl font-bold text-white sm:text-3xl">
            Trackly solves this with one connected platform
          </h3>
          <p className="relative mx-auto mt-4 max-w-2xl text-indigo-100">
            Automatic time tracking, productivity analysis, and real-time
            reporting replace manual processes — giving managers instant
            visibility and employees clear accountability, wherever they
            work.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
