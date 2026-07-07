import { Quote, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "Within a month of rolling out Trackly, our team's productive hours went up noticeably. We finally have data instead of guesses.",
    name: "Amara Chen",
    role: "Operations Director, BrightPath Digital",
    initials: "AC",
  },
  {
    quote:
      "Managing three remote teams used to mean chasing status updates all day. Now I see everything from one dashboard in minutes.",
    name: "Daniel Ortiz",
    role: "Engineering Manager, NovaStack",
    initials: "DO",
  },
  {
    quote:
      "Reporting used to take our team half a day every week. With Trackly it's automatic, accurate, and always ready to share.",
    name: "Priya Nair",
    role: "COO, Lumen Consulting",
    initials: "PN",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by teams who value visibility"
          description="Here's how businesses are using Trackly to manage productivity with confidence."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className="flex flex-col rounded-2xl border border-white/10 bg-card p-8 backdrop-blur-md transition-colors hover:border-indigo-400/30 hover:bg-card-hover"
            >
              <Quote className="h-8 w-8 text-indigo-500/40" strokeWidth={1.5} />
              <div className="mt-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                “{t.quote}”
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-blue-500 text-sm font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
