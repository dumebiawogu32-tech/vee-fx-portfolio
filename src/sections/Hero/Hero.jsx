import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { MOTION_OK, safeSplit } from '../../lib/motion';
import { site } from '../../content/site';
import { Tag } from '../../components/ui/Tag';
import { Button } from '../../components/ui/Button';
import { SmartLink } from '../../components/ui/SmartLink';
import './Hero.css';

/*
  Pixel squares (§5.3), positions measured from the reference.
  [desktop left %, desktop top %, mobile left %, mobile top %, colour]
*/
const PIXELS = [
  [2.8, 24.2, 4.3, 50.5, 'blue'],
  [26.5, 9.5, 63, 41, 'pink'], // mobile moved off the 3-line headline
  [73.1, 38.9, 59.7, 50.5, 'butter'],
  [96.7, 9.5, 93, 38, 'ice'], // mobile kept clear of the Menu button
  [14.2, 96.5, 30, 97, 'orange'], // mobile kept clear of the Scroll label
  [37.9, 66.9, 37, 48.4, 'lilac'],
  [61.6, 81.7, 69.6, 88.8, 'lime'],
  [85.3, 81.7, 92.5, 68.6, 'red'],
];

/** Places the tag list just after the end of headline line 2 (reference: 32px gap, ~0.39em down). */
function useTagsBesideLine(headRef, lineRef) {
  useLayoutEffect(() => {
    const head = headRef.current;
    const line = lineRef.current;
    if (!head || !line) return undefined;

    // offset* values ignore transforms, so the measurement stays correct while
    // the intro animation is moving the line.
    const place = () => {
      let x = 0;
      let y = 0;
      for (let el = line; el && el !== head; el = el.offsetParent) {
        x += el.offsetLeft;
        y += el.offsetTop;
      }
      const fs = parseFloat(getComputedStyle(line).fontSize);
      head.style.setProperty('--tags-x', `${x + line.offsetWidth + 32}px`);
      head.style.setProperty('--tags-y', `${y + fs * 0.39}px`);
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(head);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [headRef, lineRef]);
}

/*
  Intro sequence (§5.1): squares grow out of thin slivers, the headline lines rise
  from behind their masks, then the tags pop in and the intro paragraph rises line
  by line. The nav fades down alongside. Waits for the web fonts (max 1.2s) so the
  lines are split with the real font metrics. Skipped entirely for reduced motion.
*/
function useHeroIntro(rootRef) {
  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = rootRef.current;
        const nav = document.querySelector('.nav__bar');
        gsap.set([root, nav], { autoAlpha: 0 });

        let cancelled = false;
        const play = contextSafe(() => {
          if (cancelled) return;
          const q = gsap.utils.selector(root);
          const intro = q('.hero__intro p')[0];
          const splitter = intro && safeSplit(intro, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
          const split = splitter?.split;

          gsap.set([root, nav], { autoAlpha: 1 });
          // with a cover page in front, the intro waits until the hero scrolls into view
          const hasCover = Boolean(site.hero.cover);
          const tl = gsap.timeline({
            paused: hasCover,
            defaults: { ease: 'power4.out' },
            onComplete: () => splitter?.restore(),
          });

          tl.from(q('.hero__px'), {
            scaleX: 0.06,
            scaleY: 0.6,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'expo.out',
            stagger: { each: 0.06, from: 'random' },
            clearProps: 'transform,opacity,visibility',
          })
            .from(q('.hero__bold'), { yPercent: 105, duration: 1.25, stagger: 0.16 }, 0.25)
            // the script line then "writes" itself in, left to right
            .fromTo(
              q('.hero__script'),
              { clipPath: 'inset(-30% 100% -60% -20%)' },
              {
                clipPath: 'inset(-30% -20% -60% -20%)',
                duration: 1.3,
                ease: 'power2.inOut',
                stagger: 0.18,
                clearProps: 'clipPath',
              },
              0.75,
            )
            .from(
              q('.hero__tags li'),
              { autoAlpha: 0, y: 14, scale: 0.85, duration: 0.7, ease: 'back.out(2)', stagger: 0.06 },
              0.9,
            )
            .from(split ? split.lines : [], { yPercent: 105, duration: 1, stagger: 0.08 }, 0.95)
            .from(q('.hero__scroll, .hero__cta'), { autoAlpha: 0, y: 16, duration: 0.8, ease: 'power3.out' }, 1.1)
            .from(hasCover ? [] : nav, { autoAlpha: 0, y: -16, duration: 0.9, ease: 'power3.out', clearProps: 'all' }, 0.6);

          if (hasCover) {
            gsap.from(nav, { autoAlpha: 0, y: -16, duration: 0.9, ease: 'power3.out', clearProps: 'all', delay: 0.4 });
            ScrollTrigger.create({ trigger: root, start: 'top 70%', once: true, onEnter: () => tl.play() });
          }
        });

        const fontsReady = document.fonts?.ready ?? Promise.resolve();
        Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(play);

        return () => {
          cancelled = true;
          gsap.set(nav, { clearProps: 'all' });
        };
      });
    },
    { scope: rootRef },
  );
}

export function Hero() {
  const { hero, cta } = site;
  const headRef = useRef(null);
  const line2Ref = useRef(null);
  const rootRef = useRef(null);
  useTagsBesideLine(headRef, line2Ref);
  useHeroIntro(rootRef);

  return (
    <section id="top" className="hero" aria-label="Introduction" ref={rootRef}>
      <div className="hero__pixels" aria-hidden="true">
        {PIXELS.map(([x, y, mx, my, c], i) => (
          <span
            key={i}
            className="hero__px"
            style={{ '--x': `${x}%`, '--y': `${y}%`, '--mx': `${mx}%`, '--my': `${my}%`, background: `var(--px-${c})` }}
          />
        ))}
      </div>

      <div className="hero__head" ref={headRef}>
        <h1
          className="t-h1 hero__title"
          aria-label={`${hero.headline.script} ${hero.headline.bold}`}
        >
          <span className="hero__line hero__line--script" aria-hidden="true">
            <span className="hero__line-inner hero__script">{hero.headline.script}</span>
          </span>
          <span className="hero__line hero__line--bold" aria-hidden="true">
            <span className="hero__line-inner hero__bold" ref={line2Ref}>
              {hero.headline.bold}
            </span>
          </span>
        </h1>
        <ul className="hero__tags" aria-label="Disciplines">
          {hero.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__foot">
        <SmartLink href="#about" className="hero__scroll t-mono" aria-label="Scroll to about">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>{hero.scrollLabel}</span>
        </SmartLink>
        <div className="hero__intro">
          <p className="t-intro">
            <span className="hero__indent" aria-hidden="true" />
            {hero.intro}
          </p>
          <Button href={cta.href} className="hero__cta">
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
