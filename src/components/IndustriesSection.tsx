import {
  Building2,
  Code2,
  Headset,
  Megaphone,
  MonitorSmartphone,
  Rocket,
  Users,
  Wrench,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const INDUSTRIES = [
  { icon: Code2, label: "IT Companies" },
  { icon: MonitorSmartphone, label: "Software Agencies" },
  { icon: Megaphone, label: "Digital Marketing Agencies" },
  { icon: Rocket, label: "Startups" },
  { icon: Users, label: "Remote Teams" },
  { icon: Headset, label: "BPOs" },
  { icon: Wrench, label: "Consulting Firms" },
  { icon: Building2, label: "Enterprises" },
];

export default function IndustriesSection() {
  return (
    <section id="solutions" className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title="Built for every kind of team"
          description="Wherever work happens, Trackly helps you see it clearly."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => (
            <Reveal
              key={industry.label}
              delay={i * 0.05}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-card px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-card-hover"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition-colors group-hover:bg-indigo-500/15">
                <industry.icon
                  className="h-5 w-5 text-indigo-400"
                  strokeWidth={2}
                />
              </div>
              <span className="text-sm font-medium text-slate-200">
                {industry.label}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
