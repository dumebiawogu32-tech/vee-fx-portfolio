import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

/*
  Lenis ↔ ScrollTrigger sync
  - Lenis is driven by GSAP's ticker (one RAF loop for everything).
  - Every Lenis scroll event updates ScrollTrigger.
  - lagSmoothing(0) stops GSAP from "catching up" after a stall, which would desync Lenis.
  - With prefers-reduced-motion, Lenis is not created and native scrolling is used.
*/

const ScrollContext = createContext({ lenis: null, scrollTo: () => {} });

export function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const instance = new Lenis({
      lerp: 0.1, // light smoothing — the reference uses near-native scroll
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = instance;
    setLenis(instance);

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Refresh trigger positions once fonts have loaded (prevents layout-shift offsets).
  useEffect(() => {
    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

    // …and whenever the page height changes later (images loading, content edits),
    // so scroll-triggered reveals never fire at stale positions.
    let lastH = document.body.offsetHeight;
    let t;
    const ro = new ResizeObserver(() => {
      const h = document.body.offsetHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, []);

  const scrollTo = (target, options = {}) => {
    const l = lenisRef.current;
    const offset = options.offset ?? 0;
    if (l) {
      // the mobile menu pauses Lenis while open; a link inside it asks to
      // scroll in the same moment, and a paused Lenis ignores that
      if (l.isStopped) l.start();
      l.scrollTo(target, { offset, duration: 1.4, ...options });
      return;
    }
    // Native fallback (reduced motion)
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (typeof target === 'number') window.scrollTo({ top: target });
    else el?.scrollIntoView({ block: 'start' });
  };

  return <ScrollContext.Provider value={{ lenis, scrollTo }}>{children}</ScrollContext.Provider>;
}

export const useSmoothScroll = () => useContext(ScrollContext);
