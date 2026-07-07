import { Activity, Clock, TrendingUp, Users, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import DashboardPreview from "@/components/hero/DashboardPreview";
import FloatingMetricCard from "@/components/hero/FloatingMetricCard";
import { APP_SIGNUP_URL, DEMO_URL } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-canvas pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute top-[-10%] left-[10%] h-[28rem] w-[28rem] rounded-full bg-indigo-600/25 blur-3xl" />
        <div className="animate-blob absolute top-[10%] right-[5%] h-[24rem] w-[24rem] rounded-full bg-blue-500/20 blur-3xl [animation-delay:6s]" />
        <div className="animate-blob absolute bottom-[-15%] left-[30%] h-[26rem] w-[26rem] rounded-full bg-violet-600/20 blur-3xl [animation-delay:12s]" />
      </div>

      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-300 uppercase backdrop-blur">
            Workforce Intelligence Platform
          </span>
          <h1 className="mt-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Track Every Hour. Understand Every Team. Improve Every Outcome.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-balance text-slate-400">
            Trackly helps businesses monitor productivity, track work hours,
            analyze workforce performance, and make smarter operational
            decisions through real-time insights and analytics.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={APP_SIGNUP_URL} size="lg">
              Get Started
            </Button>
            <Button href={DEMO_URL} variant="secondary" size="lg">
              Book Demo
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="relative flex items-center justify-center px-6 py-10 sm:px-10">
            <DashboardPreview />
            <FloatingMetricCard
              icon={<TrendingUp className="h-4 w-4 text-white" strokeWidth={2} />}
              value={92}
              suffix="%"
              label="Productivity Score"
              className="-top-4 -left-6 hidden sm:flex"
              delay={0}
            />
            <FloatingMetricCard
              icon={<Clock className="h-4 w-4 text-white" strokeWidth={2} />}
              value={1240}
              label="Hours Tracked"
              className="top-1/3 -right-8 hidden sm:flex"
              delay={1.5}
            />
            <FloatingMetricCard
              icon={<Users className="h-4 w-4 text-white" strokeWidth={2} />}
              value={156}
              label="Employees Active"
              className="-bottom-6 -left-4 hidden sm:flex"
              delay={3}
            />
            <FloatingMetricCard
              icon={<Zap className="h-4 w-4 text-white" strokeWidth={2} />}
              label="Real-Time Insights"
              className="right-2 -bottom-8 hidden sm:flex"
              delay={4.5}
            />
          </div>
        </Reveal>
      </Container>

      <div className="absolute inset-x-0 bottom-0 z-10 hidden items-center justify-center gap-2 pb-4 text-xs text-slate-500 sm:flex">
        <Activity className="h-3.5 w-3.5" />
        Trusted by 1,200+ growing teams worldwide
      </div>
    </section>
  );
}
