import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { APP_SIGNUP_URL } from "@/lib/constants";

export default function PlaceholderPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="relative flex-1 overflow-hidden bg-canvas pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-blob absolute top-[-10%] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />
        </div>
        <Container className="relative max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase backdrop-blur">
            {eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <div className="mt-6 space-y-4 text-left text-base leading-relaxed text-slate-400">
            {children}
          </div>
          <div className="mt-10">
            <Button href={APP_SIGNUP_URL}>Get Started</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
