import { useEffect, useState } from 'react';

/**
 * Returns true when the nav should be hidden: scrolling down and past `threshold`.
 * Reference behaviour: nav slides up on scroll down, returns on scroll up (§5.2).
 * Uses native scroll events, which Lenis also fires, so it works with or without Lenis.
 */
export function useHideOnScroll(threshold = 120) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) > 4) {
          setHidden(delta > 0 && y > threshold);
          lastY = y;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return hidden;
}
