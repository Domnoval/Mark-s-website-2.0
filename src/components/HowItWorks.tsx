import FadeIn from "./FadeIn";

const STEPS = [
  {
    title: "Align",
    body:
      "Tell us the shape of your gathering — who's coming, why it matters, and what needs to move forward.",
  },
  {
    title: "Arrive",
    body:
      "Settle into a space built to hold the work. We handle every detail on the ground so you can be present.",
  },
  {
    title: "Pivot",
    body:
      "Leave with direction. The session ends — the clarity doesn't. Most teams make their next decision before they're home.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-6 py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold">
            The arc
          </p>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Three steps from inquiry{" "}
            <span className="text-cream/50">to outcome.</span>
          </h2>
        </FadeIn>

        <div className="relative mt-20">
          {/* Connecting line (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[46px] right-[46px] top-[46px] hidden h-px bg-gradient-to-r from-gold/5 via-gold/40 to-gold/5 md:block"
          />
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.12}>
                <div className="relative">
                  <div className="relative z-10 mb-6 flex h-[92px] w-[92px] items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-gold/25 bg-obsidian" />
                    <div className="absolute inset-[6px] rounded-full border border-gold/40" />
                    <span className="relative font-display text-3xl text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-cream">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-cream/60">{step.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
