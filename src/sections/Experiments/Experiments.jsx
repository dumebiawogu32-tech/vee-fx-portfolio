import { useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines } from '../../lib/motion';
import { Media } from '../../components/ui/Media';
import './Experiments.css';

/*
  Card layout around the centred heading. Each entry:
  [left %, top %, width (vw at desktop), rotation deg, parallax speed]
  Speed is consumed by the Stage 4 scroll animation (different speeds = layered depth, §5.7).
*/
export const CARD_LAYOUT = [
  [10, 6, 22, -8, 1.25],
  [55, 2, 16, 7, 0.9],
  [74, 22, 19, -5, 1.4],
  [3, 46, 17, 6, 1.1],
  [32, 62, 16, -12, 1.5],
  [56, 58, 15, 4, 0.8],
  [78, 64, 17, 14, 1.2],
  [26, 20, 13, 10, 0.7],
];

/*
  Layered "flying posters" parallax (§5.7): each card is scrubbed to the scroll
  with its own speed, a horizontal drift (±100px) and a scale change (~±15%),
  keeping its rotation. Mobile uses smaller distances.
*/
function useExperimentsMotion(rootRef) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(rootRef);
      mm.add(
        {
          desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { desktop } = ctx.conditions;
          revealLines(q('.xp__title')[0], { stagger: 0.12 });
          const travel = desktop ? 420 : 220;
          const drift = desktop ? 100 : 40;
          q('.xp__card').forEach((card, i) => {
            const [, , , r, speed] = CARD_LAYOUT[i % CARD_LAYOUT.length];
            const dir = i % 2 === 0 ? 1 : -1;
            const grow = i % 3 === 0 ? -1 : 1;
            gsap.fromTo(
              card,
              { y: travel * speed, x: -drift * dir, scale: 1 - 0.15 * grow * 0.5, rotation: r },
              {
                y: -travel * speed,
                x: drift * dir,
                scale: 1 + 0.15 * grow * 0.5,
                rotation: r + dir * 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: rootRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              },
            );
          });
        },
      );
    },
    { scope: rootRef },
  );
}

export function Experiments() {
  const { experiments } = site;
  const rootRef = useRef(null);
  useExperimentsMotion(rootRef);

  return (
    <section className="xp" aria-labelledby="xp-title" ref={rootRef}>
      <div className="xp__stage">
        <h2 id="xp-title" className="t-h2-sm xp__title">
          {experiments.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>

        <ul className="xp__cards">
          {experiments.items.map((item, i) => {
            const [x, y, w, r, speed] = CARD_LAYOUT[i % CARD_LAYOUT.length];
            return (
              <li
                key={i}
                className="xp__card"
                data-speed={speed}
                style={{ '--x': `${x}%`, '--y': `${y}%`, '--w': `${w}vw`, '--r': `${r}deg` }}
              >
                <Media image={item.image} alt={item.alt} label={item.alt} className="xp__media" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
