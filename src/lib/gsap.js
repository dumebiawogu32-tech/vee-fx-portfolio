// Single place where GSAP plugins are registered.
// Import { gsap, ScrollTrigger, SplitText, useGSAP } from here, never from 'gsap' directly,
// so plugins are always registered exactly once.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

gsap.defaults({ ease: 'power3.out', duration: 0.9 });

// Breakpoints shared by gsap.matchMedia() and CSS (keep in sync with styles).
export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduced).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
