import { useState, type FormEvent } from "react";
import FadeIn from "./FadeIn";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Client-side only for now. Wire to a real endpoint later.
    setSent(true);
  }

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 lg:px-10 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(109,40,217,0.18), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <FadeIn>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold">
            Start a conversation
          </p>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            There are moments when a change in setting{" "}
            <span className="text-gold">changes everything.</span>
          </h2>
          <p className="mt-6 text-cream/60">
            Tell us what you're working on. We'll respond within one business day
            with availability, next steps, and — if it's the right fit — a quiet
            path forward.
          </p>
          <div className="mt-10 space-y-2 text-sm text-cream/50">
            <div>Lazy Lake · Wilton Manors · Florida</div>
            <div>hello@lionsgate.co</div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/5 bg-white/[0.025] p-8 backdrop-blur-sm md:p-10"
          >
            {sent ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-2xl text-gold ring-1 ring-gold/30">
                  ✓
                </div>
                <h3 className="text-xl font-medium text-cream">Received.</h3>
                <p className="mt-2 max-w-xs text-sm text-cream/60">
                  We'll be in touch within one business day. The door is open.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs uppercase tracking-[0.18em] text-cream/60"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-obsidian/50 px-4 py-3 text-cream placeholder-cream/30 outline-none transition focus:border-gold/60 focus:bg-obsidian/70"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs uppercase tracking-[0.18em] text-cream/60"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-obsidian/50 px-4 py-3 text-cream placeholder-cream/30 outline-none transition focus:border-gold/60 focus:bg-obsidian/70"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs uppercase tracking-[0.18em] text-cream/60"
                    >
                      What are you planning?
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full resize-none rounded-lg border border-white/10 bg-obsidian/50 px-4 py-3 text-cream placeholder-cream/30 outline-none transition focus:border-gold/60 focus:bg-obsidian/70"
                      placeholder="Retreat size, dates, what you want to move forward..."
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-medium text-obsidian transition hover:bg-gold-light hover:shadow-[0_0_50px_-10px_rgba(200,169,106,0.7)]"
                >
                  Pivot
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </>
            )}
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
