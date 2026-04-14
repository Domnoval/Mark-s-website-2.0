import FadeIn from "./FadeIn";

const LOGOS = [
  "NORTHFIELD CAPITAL",
  "MERIDIAN & CO.",
  "LYRA STRATEGY",
  "ASCENDANT PARTNERS",
  "CORVUS GROUP",
  "ALIGNMENT VENTURES",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-white/5 bg-white/[0.015] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn>
          <p className="mb-10 text-center text-xs uppercase tracking-[0.25em] text-cream/45">
            Trusted by leadership teams from
          </p>
          <div className="grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {LOGOS.map((logo) => (
              <div
                key={logo}
                className="flex items-center justify-center text-center font-display text-[13px] tracking-[0.18em] text-cream/40 transition hover:text-cream/80"
              >
                {logo}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
