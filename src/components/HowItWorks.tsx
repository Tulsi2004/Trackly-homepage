import { BriefcaseBusiness, LayoutDashboard, ScanEye } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Employees work normally",
    description:
      "Your team clocks in and works throughout the day exactly as they always have — no change in workflow.",
  },
  {
    number: "02",
    icon: ScanEye,
    title: "Trackly records activity automatically",
    description:
      "In the background, Trackly captures work activity, productivity, and work hours in real time.",
  },
  {
    number: "03",
    icon: LayoutDashboard,
    title: "Managers get actionable insights",
    description:
      "Reports, analytics, and workforce insights appear on one centralized dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="From work to insight in three simple steps"
          description="Trackly runs quietly in the background so your team can focus on work, while you get the visibility you need."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="absolute top-14 right-[16.5%] left-[16.5%] hidden h-px overflow-hidden bg-white/10 lg:block">
            <div className="animate-flow h-full w-1/4 bg-linear-to-r from-transparent via-indigo-400 to-transparent" />
          </div>
          {STEPS.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 0.12}
              className="relative rounded-2xl border border-white/10 bg-card p-8"
            >
              <span className="text-sm font-bold tracking-widest text-indigo-400">
                {step.number}
              </span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-blue-500">
                <step.icon className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
