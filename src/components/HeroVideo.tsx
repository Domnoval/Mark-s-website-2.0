import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Props = {
  /** Path to the looping mp4. Drop your Leonardo render at /public/videos/hero.mp4. */
  src?: string;
  /** Optional poster shown while the video is loading or if it fails. */
  poster?: string;
};

/**
 * Full-bleed cinematic video background for the hero.
 *
 * Behavior:
 * - Autoplays muted + looping (required for browser autoplay policy).
 * - Skips video entirely when the user prefers reduced motion — falls back to poster only.
 * - Hides on small screens by default (videos eat mobile data) — falls back to poster.
 * - Gracefully falls back to the poster image if the video file is missing (404).
 * - Adds darkening gradient overlays for text contrast against bright footage.
 *
 * Drop your Leonardo Motion render at:   public/videos/hero.mp4
 * Drop your hero poster image at:        public/images/hero-poster.jpg
 */
export default function HeroVideo({
  src = "/videos/hero.mp4",
  poster = "/images/hero-poster.jpg",
}: Props) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    // Some browsers ignore the `autoPlay` attribute until JS calls .play().
    const v = videoRef.current;
    if (!v || reduce) return;
    const tryPlay = () => v.play().catch(() => setVideoFailed(true));
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener("loadeddata", tryPlay, { once: true });
  }, [reduce]);

  const showVideo = !reduce && !videoFailed;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {showVideo && (
        <video
          ref={videoRef}
          className="hidden h-full w-full object-cover md:block"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={poster}
          onError={() => setVideoFailed(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Mobile / reduced-motion / fallback: poster image */}
      <img
        src={poster}
        alt=""
        className={`h-full w-full object-cover ${showVideo ? "md:hidden" : ""}`}
        onError={(e) => {
          // If poster also missing, hide it so the obsidian background shows through.
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />

      {/* Contrast overlays — left-to-right gradient keeps headline legible
          even over bright footage; bottom gradient eases into the next section. */}
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/30 lg:via-obsidian/70 lg:to-obsidian/10" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
    </div>
  );
}
