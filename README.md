# Memory SL Official Website

Official website for **Memory SL**, a premier live music band based in Kandy, Sri Lanka, performing island-wide for weddings, corporate events, concerts, and nightlife venues — alongside **Memory Soundgear** professional audio & lighting infrastructure.

---

## Live Website

[https://www.memorysl.com](https://www.memorysl.com)

---

## Features

- **Responsive mobile-first design** with art-directed desktop & mobile hero imagery and preloaded LCP assets
- **Optimized media pipeline** using compressed WebP assets and native lazy loading
- **Band Members, Events, Wedding Packages, Original Productions, Soundgear, Clients & Contact** sections
- **Click-to-load YouTube preview modal** for *Memory On Street*
- **Direct WhatsApp booking CTAs** with pre-filled event inquiry messages
- **Accessible, reduced-motion-friendly animations** powered by Framer Motion (`LazyMotion`)
- **SEO & Social Ready** with Open Graph/Twitter cards, JSON-LD `MusicGroup` / `LocalBusiness` structured data, sitemap, and web manifest

---

## Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind CSS 3, Framer Motion (`LazyMotion`)
- **Deployment:** Automated GitHub Actions workflow to GitHub Pages (`www.memorysl.com`)

---

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run lint     # Run ESLint
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
```

### Media Asset Guidelines
- Store all site photography as **WebP** sized to max `2x` display dimensions (`<= 1600px` hero, `<= 1200px` cards, `<= 720px` portraits, `<= 320px` logos).
- Avoid committing raw `.mp4` videos or multi-megabyte camera originals to git.

---

## Credits

- **Client:** Memory SL Music Band
- **Powered by:** Dollyva
- **License:** All rights reserved to Memory SL for media and content.
