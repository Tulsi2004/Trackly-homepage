import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { APP_SIGNUP_URL, DEMO_URL } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute top-1/2 left-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/25 blur-3xl" />
        <div className="animate-blob absolute top-1/3 right-1/4 h-[22rem] w-[22rem] rounded-full bg-blue-500/20 blur-3xl [animation-delay:8s]" />
      </div>
      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            Ready to Unlock Your Team&apos;s Full Potential?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-balance text-slate-400">
            Join modern businesses using Trackly to gain visibility, improve
            productivity, and make smarter workforce decisions.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={APP_SIGNUP_URL} size="lg">
              Get Started
            </Button>
            <Button href={DEMO_URL} variant="secondary" size="lg">
              Book Demo
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
