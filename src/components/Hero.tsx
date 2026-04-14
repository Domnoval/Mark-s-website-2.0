import { motion } from "framer-motion";
import HeroVideo from "./HeroVideo";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-20 lg:px-10 lg:pt-44 lg:pb-32">
      {/* Cinematic looping video background. Drop hero.mp4 in /public/videos/.
          Until the file exists, this gracefully falls back to the obsidian background
          and the SVG HeroVisual on the right side stays visible. */}
      <HeroVideo />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1.5 text-xs uppercase tracking-[0.22em] text-gold"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            Lazy Lake · Wilton Manors · Florida
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl leading-[1.04] font-medium tracking-tight text-cream md:text-6xl lg:text-7xl"
          >
            The venue where{" "}
            <span className="relative inline-block">
              <span className="relative text-gold">leaders come to pivot</span>
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70 md:text-xl"
          >
            A private estate engineered as the environment where retreats,
            strategy sessions, and pivotal conversations actually move forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-medium text-obsidian transition hover:bg-gold-light hover:shadow-[0_0_50px_-10px_rgba(200,169,106,0.7)]"
            >
              Pivot
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-7 py-4 text-base text-cream/90 transition hover:border-cream/40 hover:bg-white/5"
            >
              See how it works
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-cream/40"
          >
            <div>
              <div className="text-2xl font-display text-cream/90">30</div>
              <div className="mt-1">Guests seated</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <div className="text-2xl font-display text-cream/90">12</div>
              <div className="mt-1">Overnight suites</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <div className="text-2xl font-display text-cream/90">1</div>
              <div className="mt-1">Private estate</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative flex items-center justify-center lg:justify-end"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
