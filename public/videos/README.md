# /public/videos

This is where the cinematic looping hero video lives.

## What goes here

Drop your final rendered Leonardo Motion (or any other tool's) `.mp4` here and **name it `hero.mp4`**. The site picks it up automatically — no code changes needed.

Recommended specs for the hero loop:

- **Format:** `.mp4` (H.264, AAC audio — though we mute it)
- **Resolution:** 1920×1080 (1080p) is the sweet spot. 2K/4K is overkill for a background and bloats the page.
- **Aspect ratio:** 16:9
- **Duration:** 6–8 seconds (Leonardo Motion default is fine)
- **Loop:** Make the **first frame and last frame match** so the loop is seamless. In Leonardo Motion, set the same image as the start frame and end frame, then describe a motion that returns to the start position (e.g. "slow cinematic dolly in, then dolly out to original framing").
- **File size:** Aim for **under 5 MB**. Compress if needed — tools like HandBrake or `ffmpeg` work great. A bloated background video is the #1 way to make the page feel slow.

## Optional: a poster image

The site also looks for `public/images/hero-poster.jpg` — a single-frame still that displays:

- While the video is loading
- On mobile devices (we don't ship the video to phones — saves data)
- If the video file is missing or fails to load
- If the visitor has `prefers-reduced-motion` enabled

Use the **first frame of your video** as the poster. Easiest way: open the .mp4 in any video player, pause on frame 1, screenshot it, save as `hero-poster.jpg`. Or have Leonardo export a still alongside the video.

## When the file lands

Once `hero.mp4` is in this folder:

1. Save the file
2. The Vite dev server (`npm run dev`) will hot-reload automatically
3. Refresh the browser
4. The video should be playing as the hero background

If something looks wrong (text unreadable, video clipped, wrong aspect), tell me and I'll tune the contrast overlays in `src/components/HeroVideo.tsx`.
