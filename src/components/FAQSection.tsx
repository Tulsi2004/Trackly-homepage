"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const FAQS = [
  {
    question: "What is Trackly?",
    answer:
      "Trackly is a workforce intelligence platform that helps businesses monitor productivity, track work hours, and analyze team performance from one real-time dashboard.",
  },
  {
    question: "How does Trackly track productivity?",
    answer:
      "Trackly automatically records work activity, active vs. idle time, and work patterns, then turns that data into productivity scores and trend reports.",
  },
  {
    question: "Is Trackly suitable for remote teams?",
    answer:
      "Yes. Trackly is built to give the same visibility into remote and distributed teams that you'd have with an in-office team.",
  },
  {
    question: "Can managers view reports?",
    answer:
      "Managers get access to team-level and individual reports, including productivity summaries, attendance, and performance analytics.",
  },
  {
    question: "Is employee data secure?",
    answer:
      "Employee data is handled with industry-standard security practices, including encryption and access controls, to keep workforce data protected.",
  },
  {
    question: "How do I get started?",
    answer:
      "Click \"Get Started\" to create your Trackly account and begin setting up your team — no complex setup or installation required.",
  },
  {
    question: "Can Trackly scale with growing businesses?",
    answer:
      "Yes. Trackly is built to scale from small teams to large enterprises, with department-level analytics and workforce insights that grow with your headcount.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-canvas py-24 sm:py-32">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know before getting started with Trackly."
        />

        <div className="mt-14 space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.question} delay={i * 0.03}>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-card">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                        open ? "rotate-180 text-indigo-400" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
