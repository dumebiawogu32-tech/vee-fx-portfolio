/*
  Reusable reveal animations (Stage 4).
  Call these inside a gsap.matchMedia() callback that only runs when the visitor
  has NOT asked for reduced motion, so everything is reverted automatically when
  the media query changes or the component unmounts.

  Text is split lazily, at the moment its ScrollTrigger fires, so line breaks are
  measured with the real web fonts and the final layout. The split is reverted
  as soon as the animation ends, leaving the original markup (and accessibility
  tree) untouched and responsive.
*/
import { gsap, ScrollTrigger, SplitText } from './gsap';

export const EASE_REVEAL = 'power4.out';
const DEFAULT_START = 'top 85%';

/**
 * SplitText without breaking React: the element's children are React-managed,
 * so we split deep clones of them and, when done, put the ORIGINAL nodes back.
 * (A plain split.revert() rebuilds the markup from HTML, and React then crashes
 * the next time it updates that text, e.g. on a content edit.)
 */
export function safeSplit(el, vars) {
  const originals = [...el.childNodes];
  el.replaceChildren(...originals.map((n) => n.cloneNode(true)));
  const split = SplitText.create(el, vars);
  const restore = () => {
    split.revert();
    el.replaceChildren(...originals);
  };
  return { split, restore };
}

/** Runs `fn` once when `trigger` scrolls past `start` (also fires on load if already past). */
function onceInView(trigger, start, fn) {
  return ScrollTrigger.create({ trigger, start, once: true, onEnter: fn });
}

/**
 * Masked line-by-line rise (reference H2 / statement reveal).
 * Lines slide up from behind an invisible mask, one after another.
 */
export function revealLines(el, { trigger = el, start = DEFAULT_START, delay = 0, stagger = 0.1, duration = 1.1 } = {}) {
  if (!el) return;
  gsap.set(el, { autoAlpha: 0 });
  onceInView(trigger, start, () => {
    const { split, restore } = safeSplit(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    gsap.set(el, { autoAlpha: 1 });
    gsap.from(split.lines, {
      yPercent: 110,
      duration,
      delay,
      stagger,
      ease: EASE_REVEAL,
      onComplete: restore,
    });
  });
}

/**
 * Word-by-word appear (reference services paragraph): each word fades and rises a little.
 */
export function revealWords(el, { trigger = el, start = DEFAULT_START, delay = 0, stagger = 0.018, duration = 0.7 } = {}) {
  if (!el) return;
  gsap.set(el, { autoAlpha: 0 });
  onceInView(trigger, start, () => {
    const { split, restore } = safeSplit(el, { type: 'words', wordsClass: 'split-word' });
    gsap.set(el, { autoAlpha: 1 });
    gsap.from(split.words, {
      autoAlpha: 0,
      yPercent: 60,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      onComplete: restore,
    });
  });
}

/** Simple staggered rise + fade for blocks (cards, labels, footer columns). */
export function revealUp(targets, { trigger, start = DEFAULT_START, y = 60, x = 0, stagger = 0.1, delay = 0, duration = 1 } = {}) {
  const els = gsap.utils.toArray(targets);
  if (!els.length) return;
  gsap.from(els, {
    y,
    x,
    autoAlpha: 0,
    duration,
    delay,
    stagger,
    ease: 'power3.out',
    scrollTrigger: { trigger: trigger || els[0], start, once: true },
  });
}

/** The two media-query branches every section uses. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
