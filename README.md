# Lionsgate — v2

Single-page landing site for Lionsgate, a private estate in Lazy Lake,
Florida for retreats, strategy sessions, and facilitated gatherings.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v3
- Framer Motion (scroll reveals, hero micro-animation)
- lucide-react (icons)
- Google Fonts: Fraunces (display), Inter (body)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  App.tsx              ← section composition
  main.tsx             ← React entry
  index.css            ← Tailwind + base styles + page background
  components/
    Nav.tsx            ← sticky top nav + Pivot CTA
    Hero.tsx           ← headline + stats + hero SVG
    HeroVisual.tsx     ← animated Lions Gate mark (pure SVG)
    TrustedBy.tsx      ← wordmark row
    Features.tsx       ← 6 benefit cards
    HowItWorks.tsx     ← Align → Arrive → Pivot
    FAQ.tsx            ← accordion
    Contact.tsx        ← form (client-side only for now)
    Footer.tsx         ← link columns + socials
    Logo.tsx           ← shared wordmark/gate mark
    FadeIn.tsx         ← scroll-reveal wrapper
```

## Known next steps

- Wire the contact form to a real endpoint (Formspree, Resend, a Route Handler, etc.).
- Replace wordmark placeholders in `TrustedBy.tsx` with real client logos when available.
- Swap the SVG hero visual for the aerial/exterior photography once delivered.
- Add real Lionsgate logo/brand SVG in `public/` and wire it into `Logo.tsx`.
