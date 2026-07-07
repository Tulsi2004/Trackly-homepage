import {
  BarChart3,
  Clock,
  LayoutDashboard,
  ScanEye,
  Timer,
  Users,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const FEATURES = [
  {
    icon: Clock,
    title: "Time Tracking",
    description: "Accurate, automatic records of when and how your team works.",
    items: ["Automatic Work Hour Tracking", "Attendance Monitoring", "Daily Activity Logs"],
  },
  {
    icon: Timer,
    title: "Productivity Analytics",
    description: "See exactly where time goes, down to the minute.",
    items: ["Productive Time Analysis", "Idle Time Detection", "Performance Trends"],
  },
  {
    icon: ScanEye,
    title: "Employee Monitoring",
    description: "Understand how work actually happens across your company.",
    items: ["Activity Insights", "Work Pattern Tracking", "Workforce Visibility"],
  },
  {
    icon: Users,
    title: "Team Performance",
    description: "Monitor performance at the individual, team, and department level.",
    items: ["Department Analytics", "Team Productivity Reports", "Employee Rankings"],
  },
  {
    icon: BarChart3,
    title: "Reporting",
    description: "Turn raw activity into reports leadership can act on.",
    items: ["Productivity Reports", "Attendance Reports", "Exportable Analytics"],
  },
  {
    icon: LayoutDashboard,
    title: "Real-Time Dashboard",
    description: "One live view of everything happening across your workforce.",
    items: ["Live Monitoring", "Workforce Metrics", "Activity Overview"],
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to manage workforce productivity"
          description="A complete toolkit for time tracking, productivity analysis, and team performance — in one platform."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal
              key={feature.title}
              delay={(i % 3) * 0.08}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-card-hover"
            >
              <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-indigo-500/0 blur-2xl transition-colors duration-300 group-hover:bg-indigo-500/20" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-blue-500 shadow-md shadow-indigo-600/30 transition-transform duration-300 group-hover:scale-110">
                <feature.icon className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="relative mt-2 text-sm text-slate-400">
                {feature.description}
              </p>
              <ul className="relative mt-4 space-y-2">
                {feature.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
