import { Instagram, Linkedin, Mail } from "lucide-react";
import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Venue",
    links: [
      { label: "The Estate", href: "#features" },
      { label: "Gathering Spaces", href: "#features" },
      { label: "Day & Night", href: "#features" },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "Private Use", href: "#how-it-works" },
      { label: "Curated", href: "#how-it-works" },
      { label: "Facilitated", href: "#how-it-works" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Led at Lionsgate", href: "#features" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-obsidian/60 px-6 pt-20 pb-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/50">
              A private estate in Lazy Lake, Florida — engineered for the
              conversations that move decisions forward.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/40 hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/40 hover:text-gold"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@lionsgate.co"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/40 hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <div className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/40">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-cream/70 transition hover:text-gold"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-xs text-cream/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Lionsgate. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-cream/70">
              Privacy
            </a>
            <a href="#" className="transition hover:text-cream/70">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
