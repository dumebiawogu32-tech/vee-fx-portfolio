import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK } from '../../lib/motion';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import { site } from '../../content/site';
import './Cover.css';

/*
  Cover page: the first full screen of the site, like the front of a printed
  portfolio. The image is shown whole (never cropped); the space around it is
  the cover's own paper colour, and the image's edges fade softly into it.
  Motion: the cover settles in on load; while scrolling away it eases back and
  the next section slides over it.
*/
export function Cover() {
  const { cover } = site.hero;
  const rootRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = rootRef.current;
        const q = gsap.utils.selector(root);
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(q('.cover__img'), { autoAlpha: 0, scale: 1.12, y: 40, duration: 1.8 })
          .from(q('.cover__hint'), { autoAlpha: 0, y: 12, duration: 0.8, ease: 'power3.out' }, 1);

        gsap.to(q('.cover__stage'), {
          scale: 0.92,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: rootRef },
  );

  if (!cover) return null;

  return (
    <section className="cover" aria-label="Portfolio cover" ref={rootRef}>
      {/* the page's main heading for screen readers and search engines */}
      {!site.hero.show && (
        <h1 className="visually-hidden">
          {site.navName}: {site.roles[0]}
        </h1>
      )}
      <div className="cover__stage">
        <img
          className="cover__img"
          src={cover.image}
          alt={cover.alt}
          width="1080"
          height="1350"
          decoding="async"
          fetchpriority="high"
        />
      </div>
      <button type="button" className="cover__hint t-mono" onClick={() => scrollTo(rootRef.current?.nextElementSibling ?? 0)}>
        <span>Enter</span>
        <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </section>
  );
}
