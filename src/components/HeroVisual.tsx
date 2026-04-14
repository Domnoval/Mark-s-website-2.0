import { motion } from "framer-motion";

/**
 * A stylized "Lions Gate" mark — two pillars meeting under a celestial orb,
 * wrapped in a slowly rotating numerological/zodiacal ring. Pure SVG so
 * there's no asset dependency and it animates cheaply.
 */
export default function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[560px]">
      {/* Aurora backdrop */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cosmic/40 via-cosmic-dark/20 to-transparent blur-3xl" />
      <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-gold/10 via-transparent to-transparent blur-2xl" />

      <motion.svg
        viewBox="0 0 400 400"
        className="relative h-full w-full"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8cd8f" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#c8a96a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c8a96a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pillar" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e8cd8f" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#c8a96a" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="ray" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8a96a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#c8a96a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer zodiacal ring (slow rotate) */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx="200"
            cy="200"
            r="184"
            fill="none"
            stroke="#c8a96a"
            strokeOpacity="0.15"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="#c8a96a"
            strokeOpacity="0.12"
            strokeWidth="0.8"
            strokeDasharray="2 6"
          />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 200 + Math.cos(angle) * 172;
            const y1 = 200 + Math.sin(angle) * 172;
            const x2 = 200 + Math.cos(angle) * 186;
            const y2 = 200 + Math.sin(angle) * 186;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#c8a96a"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
            );
          })}
        </motion.g>

        {/* Inner counter-rotating ring */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx="200"
            cy="200"
            r="132"
            fill="none"
            stroke="#c8a96a"
            strokeOpacity="0.18"
            strokeWidth="0.6"
            strokeDasharray="1 4"
          />
        </motion.g>

        {/* Central orb glow */}
        <circle cx="200" cy="200" r="95" fill="url(#orb)" />

        {/* Radiating rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="200"
            x2={200 + Math.cos((deg * Math.PI) / 180) * 175}
            y2={200 + Math.sin((deg * Math.PI) / 180) * 175}
            stroke="url(#ray)"
            strokeWidth="0.8"
            strokeOpacity="0.5"
          />
        ))}

        {/* The Gate — two pillars + arch */}
        <rect x="128" y="148" width="14" height="140" rx="2" fill="url(#pillar)" />
        <rect x="258" y="148" width="14" height="140" rx="2" fill="url(#pillar)" />
        <path
          d="M 126 150 Q 200 108 274 150"
          fill="none"
          stroke="#e8cd8f"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <path
          d="M 140 288 L 260 288"
          stroke="#c8a96a"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Pulsing 8-point star at center */}
        <motion.g
          animate={{ opacity: [0.55, 1, 0.55], scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          <path
            d="M 200 160 L 206 194 L 240 200 L 206 206 L 200 240 L 194 206 L 160 200 L 194 194 Z"
            fill="#f4f1ea"
          />
          <circle cx="200" cy="200" r="3" fill="#c8a96a" />
        </motion.g>
      </motion.svg>
    </div>
  );
}
