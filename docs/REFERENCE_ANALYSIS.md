# VEE FX — Stage 1: Reference Analysis

**Reference:** https://helloakriti.com/ (and `/about`)
**Inspected:** 9 Dec 2026, live in a browser at 1440×900 (desktop), 1024×768, 768×1024 (tablet) and 375×812 (mobile).
**Method:** computed styles and bounding boxes read from the DOM, scroll-position sampling of moving elements, hover testing, menu testing, screenshots at each section.

---

## 0. Ground rules for the recreation

| Will reproduce | Will NOT copy |
|---|---|
| Layout grid, spacing, type scale, section order and rhythm | Akriti's copy, project images, photos, logo or name |
| Colour system and section background sequence | Her font files (they're commercial; one is a *trial* licence) |
| Every motion pattern: intro, reveals, nav hide/show, hover pill, marquee, scroll-scattered cards, accordion, mobile menu | Her exact "pixel squares" arrangement 1:1. We use the same idea, re-composed around the VEE FX wordmark |

Everything is rebuilt in our own code (React + GSAP). We don't take any code from the reference, which is built in Framer.

**Font substitutes (free, licence-safe, closest match):**

| Reference (commercial) | Role | Substitute |
|---|---|---|
| PP Neue Montreal Medium / Regular | Display headings, body | **General Sans** (Fontshare) or **Inter Tight** fallback |
| PP Editorial New Regular / Italic | Serif accents, project titles, italic words | **Instrument Serif** (Google) |
| ABC Favorit Mono | Nav, labels, tags, meta | **DM Mono** (Google) |

---

## 1. Platform and tech observations

- Built in **Framer** (generator `Framer 95da0c7`). All motion is Framer's own scroll/appear system. There's no GSAP or Lenis in the reference, so our GSAP + Lenis stack is a re-implementation, not a port.
- Scrolling is **native** (no smooth-scroll hijack detected). Lenis will be tuned light (`lerp ≈ 0.1`) so it feels close to native.
- A full-page **grain overlay** (`Grain Overlay`, fixed, covers the full document) adds subtle noise texture over everything.
- **No custom cursor** replaces the system cursor. There's only a cursor-following label on project cards (see §5.4).
- **No page-transition overlay** between `/` and `/about`. Pages load, then run their intro reveal.

---

## 2. Page structure (home, desktop 1440 wide, doc height ≈ 7,140px)

| # | Framer layer | Top (px) | Height | Background | Content |
|---|---|---|---|---|---|
| — | Nav (fixed) | 0 | 42 | transparent | name left; links + dark CTA right |
| 1 | `First Fold / Introduction` | 0 | ~864 | `#FFFFF7` cream | 2-line H1, tag pills, scattered colour squares, serif intro bottom-right |
| 2 | `Work` | 906 | 2,188 | `#E8E8E3` warm grey | "selected work" H2, 3 rows × 2 project cards |
| 3 | `Services` | 3,094 | 863 | cream | H2 + scroll-filled paragraph + CTA (left); numbered list (right); marquee strip at bottom |
| 4 | `Approach` | 3,957 | 924 | `#B3D6DE` sky blue | white H2, 3 white step cards with images |
| 5 | `explorations` | 4,881 | 1,360 | `#1D1D1B` near-black | centred 2-line H2, 8 rotated artwork cards drifting at different speeds |
| 6 | `Footer → Work Together` | 6,241 | 422 | cream | giant "let's work together", pill links, social list |
| 7 | `Footer Section` | 6,663 | 478 | cream | back-to-top, city + live clock + GMT, availability, copyright |

`/about`: hero (small portrait top-left, large statement right, 2 body paragraphs) → dark `core beliefs` section with 4 pastel "sticky-note" cards scattered and rotated → same footer.

---

## 3. Design system

### 3.1 Colours

| Token | Value | Used for |
|---|---|---|
| `--cream` | `#FFFFF7` | page background |
| `--ink` | `#1D1D1B` | primary text, dark buttons, dark section |
| `--grey-bg` | `#E8E8E3` | work section, mobile menu sheet, service numbers |
| `--muted` | `#777777` | nav links, meta text, body copy, unrevealed words |
| `--footer-ink` | `#2A2A2A` | footer clock row |
| `--sky` | `#B3D6DE` | approach section |
| Pixel accents | `#328DE0` blue · `#FEA0CB` pink · `#FFF0B5` butter · `#F0873B` orange · `#C69BEE` lilac · `#93CE4E` lime · `#F25545` red · `#B3D6DE` ice | hero squares, about-page note cards |

### 3.2 Type scale (desktop 1440)

| Style | Font | Size / line-height | Tracking | Case |
|---|---|---|---|---|
| H1 hero | Sans Medium 500 | 160 / 160 (1.0) | -0.04em (-6.4px) | lowercase |
| H2 section | Sans Medium 500 | 144 / 144 | -0.04em (-5.76px) | lowercase |
| H2 explorations | Sans Medium 500 | 88 / 88 | -0.03em | lowercase |
| List item / step title | Sans Medium 56 / 67 · Serif *italic* 56 / 56 | -0.02em | lowercase |
| Contact pills | Serif 56 / 56 | -0.02em | lowercase |
| Intro paragraph | Serif 24 / 32.4 (1.35) | 0 | lowercase |
| Project title | Serif 24 / 24 | 0 | lowercase |
| Body | Sans Regular 18 / 24.3 (1.35) | 0 | lowercase |
| Social links | Sans Medium 20 / 20 | 0 | lowercase + ↗ |
| Label / nav / meta / tags | Mono 14 / 14 | 0 | UPPERCASE |

The voice is **all-lowercase** for headings and body, and **uppercase mono** for UI chrome. Italic serif is mixed into sans headings for emphasis ("the *story*").

### 3.3 Spacing and layout

- Page gutter: **20px** on every breakpoint. Full-bleed sections, no max-width container on desktop.
- Section vertical padding ≈ **80px** top (e.g. work H2 starts 80px into its section).
- Hero H1 starts at y≈162; tags sit beside line 2, right of "and websites" (x≈900).
- Work gallery: 2 columns, **row pitch 600px** (560 card + 40 gap), roughly 50/50 split, title left and meta right under each image.
- Services: two columns, text block left (~390px wide), list starting at x≈806, row pitch 76px with hairline dividers.
- Approach: 3 equal cards (~440 wide), ~16px radius, white, label → italic title → body → image.
- Tag pills: 1px ink border, fully rounded, mono 14, ~6px 8px padding.
- Primary button: ink background, cream mono text, 4px radius, trailing ↗ icon in an outlined square.

---

## 4. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| **Desktop ≥ 1200** | As above. |
| **1024** | Same layout, H1 scales down (~100px), intro paragraph stays bottom-right. |
| **Tablet 768** | Switches to the **mobile layout inside a centred column** (~600px), cream margins either side. Nav becomes `NAME … MENU`. |
| **Mobile 375** | H1 breaks to **4 lines** ("building / brands / and / websites", ~56px). Tags under H1. Intro paragraph + CTA button lower. Work becomes **1 column**. Services list becomes an **accordion with "+" icons** (numbers hidden). Marquee stays. Approach cards stack. |

### Mobile menu
- `MENU` toggles to `CLOSE`.
- A **grey (`#E8E8E3`) sheet drops down from the top**, covering ~60% of the viewport. Page stays visible below.
- Big sans links (projects / services / explorations / about) **stagger in** one by one (grey → ink fade + rise), then socials, then the CTA.

---

## 5. Motion and interaction inventory

### 5.1 Intro / load sequence
1. Page shows cream only.
2. **Colour squares appear first**, growing in from thin vertical slivers to 12×12 squares (scaleX 0→1).
3. **H1 lines reveal** (masked rise, line by line), then tags pop in, then the serif intro paragraph fades/rises.
4. Total ≈ 1.5–2s. No separate loader screen.

### 5.2 Navigation
- Fixed, 42px tall, transparent over content.
- **Hides on scroll down** (`translateY(-60px)`, opacity → 0.8) and **returns on scroll up**.
- Link hover: grey pill background fades in behind the label and the text darkens.
- CTA: dark button, the arrow icon nudges on hover.

### 5.3 Hero pixel squares
- Eight 12×12 squares in the accent palette, placed on an invisible grid. They're static after the intro (no mouse parallax detected). Decorative "pixel" motif.

### 5.4 Project cards (Selected Work)
- Cards enter on scroll (rise + fade, row by row).
- **Hover:** a small **mono pill label "live preview ↗" follows the cursor** inside the card, and the image scales slightly inside its mask.
- Title (serif) bottom-left; categories / year (mono, muted) bottom-right.

### 5.5 Services
- **Scroll-scrubbed word reveal:** the paragraph starts muted grey and **words turn ink one by one** as you scroll.
- List items: number in `#E8E8E3`, label in muted grey. They **highlight to ink on scroll-into-view / hover**.
- **Marquee:** a strip of mono pill tags separated by ✰, scrolling horizontally on an infinite loop (slow, ~30–40px/s). One tag is filled ink as an accent.

### 5.6 Approach (sky-blue)
- White H2 reveal, then the 3 cards **stagger up**. Images sit inside rounded masks.

### 5.7 Explorations (dark)
- Centred heading. **8 rotated artwork cards scattered around it, each moving at a different scroll speed** (measured: across 1,300px of scroll, cards travel between ~600 and ~1,100px vertically, also drift horizontally ±100px and change scale ~±15%). The result is a layered parallax "flying posters" effect.

### 5.8 Contact and footer
- "let's work together" giant H2 reveal.
- Pill links (serif 56px, 1px border, fully rounded) slide in from the left (they start offset around x -100). **Hover:** fill inverts.
- Socials: muted, darken on hover.
- Footer bar: `BACK TO TOP ↑` · `CITY  h:mm:ss AM  [GMT +X]` **live ticking clock** · centred availability note · copyright right.

### 5.9 About page (reference only)
- Statement hero with a small portrait.
- **"core beliefs" dark section with pastel note cards** (mono label + body), scattered and rotated, with scroll parallax.

---

## 6. Mapping the reference to VEE FX

| VEE FX section (brief) | Reference pattern reused | Notes |
|---|---|---|
| **A. Hero** | First Fold | H1 = **VEE FX** wordmark + line ("visual artist & motion designer"); tags = Visual Artist · Creative Designer · VFX · Motion Graphics · 3D. Pixel squares + intro sequence. Add a mono "SCROLL ↓" indicator (brief requirement; not in the reference). |
| **B. About** | /about hero + Services word-reveal | Statement paragraph with scroll-scrubbed word fill; portrait slot (placeholder until supplied). |
| **C. Selected Works** | Work gallery (2-col, hover pill) | Data-driven: title, category, year, description, thumbnail/video, optional link. Six slots: Konga campaigns, Graphic design, Motion, 3D product viz, VFX, Personal experiments. **All placeholders until you supply work.** |
| **D. Capabilities** | Services numbered list + marquee | Exactly 6 items: Graphic Design, Motion Graphics, Visual Effects, 3D Visualisation, Animation, Creative Direction. Mobile: accordion with a one-line description each. |
| **E. Experience** | Approach (3 cards, sky-blue) | Konga Group — Creative Designer · ESCC Education — Graphic Designer & Student Counsellor · Freelance. Dates and descriptions to be supplied. |
| **Personal experiments** | Explorations (dark, flying cards) | Best home for experiments / stills. Needs 6–8 images. |
| **F. Contact** | Work Together | "let's create together", email pill, socials. |
| **G. Footer** | Footer bar | Lagos clock, WAT [GMT +1] (assumed, please confirm), live ticking. |

All content will live in one editable file (`src/content/site.js`), so you can update text, projects and links without touching components.

---

## 7. Implementation notes for Stage 2+

- **Lenis ↔ ScrollTrigger sync:** `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))` + `gsap.ticker.lagSmoothing(0)`.
- **Text reveals:** a custom line/word splitter (no paid SplitText dependency), masked `yPercent` 110 → 0.
- **Word-fill:** each word is a span; ScrollTrigger `scrub` tweens colour from muted to ink with a stagger.
- **Explorations:** each card gets its own `y`/`x`/`rotation`/`scale` scrub with different speeds.
- **Nav hide/show:** a Lenis direction listener toggles a class with a transform transition.
- **Reduced motion:** `prefers-reduced-motion` disables Lenis, scrubs and marquee; reveals become instant.
- **Mobile:** `gsap.matchMedia()` separates desktop and mobile timelines; the accordion and menu sheet are mobile-only.

## 8. Existing file in the project folder

`index.html` (≈30 KB) is an earlier single-file prototype ("Vee • Designer") already styled after this reference. It will be **superseded** by the React/Vite build. I'll keep it as `legacy/index.html` rather than delete it.

## 9. Assets and info needed from you

1. Work samples: images or video for each project (Konga campaigns etc.), with titles, years and descriptions.
2. 6–8 images for the Personal Experiments section.
3. A portrait photo (optional) for About.
4. Experience dates and 1–2 lines per role.
5. Email, social links (Instagram, Behance, LinkedIn, etc.) and your city / time zone for the clock.
6. A logo or wordmark file, if VEE FX has one. Otherwise the wordmark is set in type.

---

## 10. Addendum: findings from Stage 3 measurement (10 Dec 2026)

These corrections and additions came from closer DOM sampling and feed directly into Stage 4.

| Area | Finding |
|---|---|
| Hero headline (≥1200px) | **Staggered**: line 1 is right-aligned (x 426→1399), line 2 left-aligned, tags 32px after the end of line 2 and ~0.39em lower. Below 1200px both lines are left-aligned. |
| Hero pixels | Measured grid (1440×864 fold): x = 40, 381, 1052, 1393, 205, 546, 887, 1228; y = 82–834 in ~128px steps. Mobile uses its own positions. |
| Work cards: entrance | Before a row enters view, its left card sits ~200px further left and its right card ~200px further right, both **scaled ×1.08**. When the row enters the viewport they **animate together** to the 2-column grid (time-based, not scrubbed). |
| Work cards: hover | The whole card scales ~×1.04 (683 → 709px) from its outer edge, and the "live preview ↗" pill follows the cursor. |
| Work cards: size | Image 683×520, 2px radius, 16px to the meta row, 19px column gap, 600px row pitch. |
| Services paragraph | The lead phrase is ink, Medium weight; the rest is muted Regular. Words are split into inline-blocks that **appear word by word** (opacity/rise) on view. It is not a scroll-scrubbed colour fill as first noted in §5.5. |
| Services list | The list column **slides in from ~150px right** on view (measured at x 806 before view, 656 after). Rows are 76px, padding 4/20/4/0, no dividers on desktop. |
| Approach cards | White, 8px radius, 20px padding, image 414×296 with 2px radius. |
| Contact pills | Padding 12/20/6, 40px radius, 10px apart, 40px under the H2. Hover fills ink. Social links hover with the grey nav pill. |
| Footer bar | Three columns: left at 20px, middle **left-aligned at 39.6%**, right column right-aligned. Sits 20px from the bottom. |
| Mobile | H1 64px/0.95 at y 68; H2 56px; intro 20px; step titles 32px; contact pills 24px; gutter 16px. |
