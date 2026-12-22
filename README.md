# VEE FX — Portfolio

React + Vite + GSAP (ScrollTrigger, SplitText) + Lenis.

## Run

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Edit content

All text, projects, links and images live in **`src/content/site.js`**. Anything marked `[PLACEHOLDER]` still needs real content.
Put images and videos in `public/` (for example `public/work/konga-1.jpg`) and reference them as `'/work/konga-1.jpg'`.

## Structure

```
src/
  content/site.js        ← all editable content
  styles/tokens.css      ← colours, type scale, spacing, motion tokens
  styles/base.css        ← reset + typography classes (.t-h1, .t-mono …)
  lib/gsap.js            ← GSAP + plugin registration (import from here)
  lib/SmoothScroll.jsx   ← Lenis ↔ ScrollTrigger sync, scrollTo()
  hooks/                 ← useHideOnScroll, useLocalTime
  components/            ← Nav, Marquee, ui/ (Button, Tag, Media, SmartLink, Grain)
  sections/              ← Hero, About, Works, Capabilities, Experience, Experiments, Contact
docs/REFERENCE_ANALYSIS.md
legacy/index.html        ← earlier single-file prototype (not used)
```
