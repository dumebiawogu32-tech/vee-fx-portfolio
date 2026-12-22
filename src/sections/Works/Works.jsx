import { useCallback, useRef, useState } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp } from '../../lib/motion';
import { Media } from '../../components/ui/Media';
import { SmartLink } from '../../components/ui/SmartLink';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';
import './Works.css';

/** '16 / 9' → 1.777… (width ÷ height) */
const ratioOf = (aspect = '683 / 520') => {
  const [a, b] = aspect.split('/').map(Number);
  return a && b ? a / b : 1.31;
};

function WorkCard({ item, hoverLabel, onPlay, role }) {
  let Wrapper = 'div';
  let wrapperProps = {};
  if (item.film) {
    Wrapper = 'button';
    wrapperProps = { type: 'button', onClick: () => onPlay(item), 'aria-label': `Play ${item.title} with sound` };
  } else if (item.link) {
    Wrapper = SmartLink;
    wrapperProps = { href: item.link };
  }
  const label = item.film ? hoverLabel : item.link ? 'View Project ↗' : 'Coming Soon';

  return (
    // in a row, each card's width share equals its width ÷ height, so every card in the row is the same height
    <article
      className={`work-card ${ratioOf(item.aspect) < 1 ? 'work-card--vertical' : ''}`}
      style={{ '--ratio': ratioOf(item.aspect) }}
    >
      <Wrapper className="work-card__link" {...wrapperProps}>
        <Media
          image={item.image}
          video={item.video}
          alt={item.title}
          label={item.title}
          className="work-card__media"
          style={item.aspect ? { aspectRatio: item.aspect } : undefined}
        >
          <span className="work-card__cursor" aria-hidden="true">
            <span className="work-card__pill t-mono">{label}</span>
          </span>
        </Media>
        <div className="work-card__meta">
          <h3 className="work-card__title t-serif">{item.title}</h3>
          <p className="work-card__cat t-mono t-muted">
            {[item.category, item.client && `For ${item.client}`, item.year].filter(Boolean).join(' / ')}
          </p>
        </div>
        {item.description && <p className="work-card__desc t-body">{item.description}</p>}
        {(item.role || role) && (
          <p className="work-card__role t-body">
            <span className="work-card__role-label t-mono t-muted">My Role</span> {item.role || role}
          </p>
        )}
      </Wrapper>
    </article>
  );
}

/** Wide showreel above the project grid. Opens the full version (with sound) if a link is set. */
function Showreel({ reel, hoverLabel, onPlay }) {
  // with a film it opens in the player (with sound); otherwise a link, or nothing
  const Wrapper = reel.film ? 'button' : reel.link ? SmartLink : 'div';
  const wrapperProps = reel.film
    ? { type: 'button', onClick: () => onPlay(reel), 'aria-label': `Play ${reel.title} with sound` }
    : reel.link
      ? { href: reel.link }
      : {};
  return (
    <div className="works__reel">
      <Wrapper className="works__reel-link" {...wrapperProps}>
        <Media
          image={reel.image}
          video={reel.video}
          alt={reel.title}
          label={reel.title}
          className="works__reel-media"
        />
        <div className="work-card__meta">
          <h3 className="work-card__title t-serif">{reel.title}</h3>
          {(reel.link || reel.film) && <p className="work-card__cat t-mono t-muted">{hoverLabel}</p>}
        </div>
      </Wrapper>
      {reel.credit && <p className="t-mono t-muted works__reel-credit">{reel.credit}</p>}
    </div>
  );
}

/*
  Desktop entrance (docs §10): before a row is in view its left card sits ~200px
  further left and its right card ~200px further right, both scaled ×1.08; they
  glide together into the grid when the row enters (time-based, not scrubbed).
  Mobile: single column, each card rises in.
  Hover: the "view project" pill follows the cursor inside the image.
*/
function useWorksMotion(rootRef) {
  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        revealLines(root.querySelector('.works__title'));
        const intro = root.querySelector('.works__intro');
        if (intro) revealUp(intro, { y: 20, delay: 0.2 });
        const reel = root.querySelector('.works__reel');
        if (reel) revealUp(reel, { y: 80, duration: 1.2, start: 'top 90%' });
      });

      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.work-card', root);
        gsap.utils.toArray('.works__row', root).forEach((rowEl) => {
          const row = gsap.utils.toArray('.work-card', rowEl);
          if (row.length === 1) {
            // a full-width card rises and settles from a slight zoom
            gsap.from(row, {
              y: 120,
              scale: 1.06,
              duration: 1.5,
              ease: 'expo.out',
              scrollTrigger: { trigger: rowEl, start: 'top 88%', once: true },
            });
            return;
          }
          gsap.from(row, {
            x: (j) => (j === 0 ? -200 : 200),
            scale: 1.08,
            transformOrigin: (j) => (j === 0 ? 'right center' : 'left center'),
            duration: 1.5,
            ease: 'expo.out',
            scrollTrigger: { trigger: rowEl, start: 'top 88%', once: true },
          });
        });

        // cursor-following pill
        const cleanups = cards.map((card) => {
          const media = card.querySelector('.work-card__media');
          const pill = card.querySelector('.work-card__cursor');
          if (!media || !pill) return null;
          gsap.set(pill, { left: 0, top: 0 });
          const toX = gsap.quickTo(pill, 'x', { duration: 0.45, ease: 'power3.out' });
          const toY = gsap.quickTo(pill, 'y', { duration: 0.45, ease: 'power3.out' });
          const local = (e) => {
            const r = media.getBoundingClientRect();
            const k = media.offsetWidth / r.width; // undo the hover scale
            return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
          };
          const onEnter = contextSafe((e) => {
            const [x, y] = local(e);
            gsap.set(pill, { x, y }); // appear under the cursor, no fly-in
            toX(x);
            toY(y);
          });
          const onMove = contextSafe((e) => {
            const [x, y] = local(e);
            toX(x);
            toY(y);
          });
          media.addEventListener('pointerenter', onEnter);
          media.addEventListener('pointermove', onMove);
          return () => {
            media.removeEventListener('pointerenter', onEnter);
            media.removeEventListener('pointermove', onMove);
          };
        });
        return () => cleanups.forEach((fn) => fn?.());
      });

      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.work-card', root).forEach((card) => {
          revealUp(card, { y: 80, duration: 1.1, start: 'top 92%' });
        });
      });
    },
    { scope: rootRef },
  );
}

/** featured items take a row of their own; the rest go two to a row */
function toRows(items) {
  const rows = [];
  let pair = [];
  items.forEach((item) => {
    if (item.featured) {
      if (pair.length) rows.push(pair);
      pair = [];
      rows.push([item]);
    } else {
      pair.push(item);
      if (pair.length === 2) {
        rows.push(pair);
        pair = [];
      }
    }
  });
  if (pair.length) rows.push(pair);
  return rows;
}

export function Works() {
  const { works } = site;
  const rootRef = useRef(null);
  const [playing, setPlaying] = useState(null);
  const closePlayer = useCallback(() => setPlaying(null), []);
  useWorksMotion(rootRef);

  return (
    <section id="work" className="section works" aria-labelledby="work-title" ref={rootRef}>
      <h2 id="work-title" className="t-h2 works__title">
        {works.heading}
      </h2>
      {works.intro && <p className="t-intro works__intro">{works.intro}</p>}
      {works.showreel && <Showreel reel={works.showreel} hoverLabel={works.hoverLabel} onPlay={setPlaying} />}
      <div className="works__grid">
        {toRows(works.items).map((row) => (
          <div key={row[0].id} className="works__row">
            {row.map((item) => (
              <WorkCard key={item.id} item={item} hoverLabel={works.hoverLabel} onPlay={setPlaying} role={works.role} />
            ))}
          </div>
        ))}
      </div>
      <VideoPlayer item={playing} onClose={closePlayer} />
    </section>
  );
}
