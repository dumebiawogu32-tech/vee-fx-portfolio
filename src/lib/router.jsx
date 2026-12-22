import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';
import { useSmoothScroll } from './SmoothScroll';

/*
  Tiny client-side router (no extra dependency).
  - path = window.location.pathname; navigate('/konga') or navigate('/#experience').
  - A dark curtain covers the page while the route swaps (skipped for reduced motion).
  - After every route change the page jumps to the URL's #hash, or to the top.
  - Browser back/forward work through popstate.
  Hosting must send every path to index.html (see vercel.json).
*/

const RouterContext = createContext({ path: '/', navigate: () => {} });

export function Router({ children }) {
  const [path, setPath] = useState(() => window.location.pathname);
  const curtainRef = useRef(null);
  const busy = useRef(false);
  const { lenis, scrollTo } = useSmoothScroll();
  const scrollToRef = useRef(scrollTo);
  scrollToRef.current = scrollTo;

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // after the new page has rendered: jump to its #hash (or the top), then re-measure triggers
  useLayoutEffect(() => {
    const el = window.location.hash ? document.querySelector(window.location.hash) : null;
    if (lenis) lenis.scrollTo(el || 0, { immediate: true, force: true });
    if (el) el.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    // only on route changes; lenis is read when it happens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);

    // same page (e.g. "/#experience" while already home): just scroll there
    if (url.pathname === window.location.pathname) {
      history.replaceState(null, '', url.pathname + url.hash);
      scrollToRef.current(url.hash || 0);
      return;
    }
    const swap = () => {
      history.pushState(null, '', url.pathname + url.hash);
      setPath(url.pathname);
    };

    if (prefersReducedMotion() || !curtainRef.current) {
      swap();
      return;
    }
    if (busy.current) return;
    busy.current = true;

    const curtain = curtainRef.current;
    gsap
      .timeline({ onComplete: () => (busy.current = false) })
      .fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'power3.inOut' })
      .add(swap)
      .to(curtain, { yPercent: -100, duration: 0.65, ease: 'power3.inOut', delay: 0.1 })
      .set(curtain, { yPercent: 100 });
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
      <div className="route-curtain" ref={curtainRef} aria-hidden="true" />
    </RouterContext.Provider>
  );
}

export const useRouter = () => useContext(RouterContext);
