import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import FadeIn from "./FadeIn";

const QUESTIONS = [
  {
    q: "How many people can Lionsgate accommodate?",
    a: "Up to 30 for seated sessions and 50 for standing receptions. Overnight capacity is 12 guests across private suites — ideal for leadership retreats and small off-sites.",
  },
  {
    q: "Where is the property located?",
    a: "Lionsgate sits on Lazy Lake in Wilton Manors — ten minutes from downtown Fort Lauderdale and twenty minutes from FLL airport. South Florida's privacy with logistics that actually work.",
  },
  {
    q: "What does an engagement typically cost?",
    a: "Private venue use starts in the low four-figure range. Curated experiences fall between mid four and low five figures. Fully facilitated engagements are typically five-figure. Every scope is tailored — we quote after an intake conversation.",
  },
  {
    q: "Can you provide facilitation, or is it venue-only?",
    a: "Both. You can use the space entirely on your own, or work directly with Mark on facilitation, strategic planning, or leadership sessions. He holds an MBA from Harvard and has led strategy at Novartis and beyond.",
  },
  {
    q: "Is food, AV, and lodging handled for us?",
    a: "Yes — each engagement is shaped end-to-end around your needs. We coordinate catering, overnight stays, transport, AV, and anything else the gathering calls for. You arrive, the rest is already in motion.",
  },
  {
    q: "What's the booking and cancellation window?",
    a: "Most dates require four weeks' notice. Urgent requests are considered case by case — reach out and we'll tell you honestly what's possible within your timeline.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 py-28 lg:px-10 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.3fr]">
        <FadeIn>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gold">
            Questions
          </p>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Before you inquire.
          </h2>
          <p className="mt-6 max-w-md text-cream/60">
            The honest answers to what most teams ask us before their first visit.
            Anything else — ask directly.
          </p>
        </FadeIn>

        <div className="divide-y divide-white/5 border-y border-white/5">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:text-gold"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-medium text-cream">{item.q}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 leading-relaxed text-cream/60">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
