import { Shield, Compass, Users, Sparkles, MoonStar, KeyRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import FadeIn from "./FadeIn";

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const FEATURES: Feature[] = [
  {
    icon: Shield,
    title: "Total privacy",
    body:
      "An entire private estate reserved for you — no lobbies, no crossed paths, no interruptions to the work at hand.",
  },
  {
    icon: Compass,
    title: "Environment as instrument",
    body:
      "Spaces that open, separate, and reconnect so conversations move through natural transitions without scripting.",
  },
  {
    icon: Users,
    title: "Facilitation on request",
    body:
      "Work directly with a Harvard-trained strategist who helps surface what matters and move decisions forward.",
  },
  {
    icon: MoonStar,
    title: "Day-to-night continuity",
    body:
      "From morning strategy to evening dinner under the stars, the property adapts without losing its gravity.",
  },
  {
    icon: Sparkles,
    title: "Curated presence",
    body:
      "Every object, material, and sightline chosen with intention. The environment does part of the work for you.",
  },
  {
    icon: KeyRound,
    title: "Turn-key from day one",
    body:
      "Catering, AV, transport, overnight suites — all handled end-to-end so your team only needs to show up.",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold">
            What the space gives you
          </p>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Not a venue.
            <br />
            <span className="text-cream/50">A working environment.</span>
          </h2>
          <p className="mt-6 max-w-xl text-cream/60">
            Lionsgate was built as an instrument — shaped for the moments when
            what's decided in the room matters more than where the room is.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <FadeIn key={title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-7 transition duration-500 hover:-translate-y-0.5 hover:border-gold/30 hover:bg-white/[0.04]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(400px circle at 50% 0%, rgba(200,169,106,0.10), transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-medium text-cream">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    {body}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
