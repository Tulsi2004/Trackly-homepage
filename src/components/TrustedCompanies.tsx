import Container from "@/components/ui/Container";

const LOGOS = [
  "Nimbus",
  "Northwind",
  "Corevia",
  "Bluepeak",
  "Vantix",
  "Orbital",
  "Fernwood",
  "Quantico",
];

export default function TrustedCompanies() {
  const loop = [...LOGOS, ...LOGOS];

  return (
    <section className="border-y border-white/5 bg-canvas py-14">
      <Container>
        <p className="text-center text-xs font-semibold tracking-wide text-slate-500 uppercase">
          Trusted by Growing Teams and Modern Businesses
        </p>
        <div className="no-scrollbar mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-16">
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="shrink-0 text-xl font-bold tracking-tight text-slate-600 select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
