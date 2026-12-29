# Premium Animated Indian Wedding Invitation

A cinematic, watercolor-inspired Indian wedding invitation built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Customization (Single Configuration File)

All wedding information is centralized in [`src/config/weddingConfig.js`](src/config/weddingConfig.js):

- **Couple details:** Bride/Groom names, parents, monogram, hashtag
- **Hero text & couple portrait:** Replace `/images/hero-couple.svg` with your own portrait placed inside `public/images/` (e.g., `/images/couple-hero.jpg`). The irregular artistic brush-stroke mask and dark-green/black/mustard ink splashes automatically frame it while keeping natural photo colors.
- **Background texture:** Set `hero.backgroundImage` to your own watercolor texture image or leave empty (`""`) to use the built-in procedural cold-press watercolor paper.
- **Events:** Edit dates, times, venues, descriptions, and dress codes for **Haldi**, **Mehendi**, **Wedding**, and **Reception**.
- **Countdown:** Update `wedding.isoDate` with your ceremony timestamp and timezone offset.
- **Gallery:** Add or swap couple photographs in `weddingConfig.gallery`.
- **Venue & Google Maps:** Update `wedding.venueName`, `wedding.address`, `wedding.mapsDirectionsUrl`, and `wedding.mapsEmbedUrl`.
- **Music:** Drop an MP3 into `public/audio/` and set `music.src` (e.g., `/audio/shehnai.mp3`). Leaving `music.src` empty plays the built-in gentle Web Audio API Indian Raga Yaman instrumental soundtrack (starts only after user interaction).
- **RSVP Backend / Google Sheets:** Set `rsvp.endpoint` to your webhook or Google Apps Script Web App URL. When left empty (`""`), the form runs in honest **preview mode** — it validates and displays a confirmation summary while explicitly noting responses are not sent or stored remotely.
