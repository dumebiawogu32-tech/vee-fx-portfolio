import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Media } from '../../components/ui/Media';

/*
  Role page work grouped by business vertical (used by /konga).
  Each vertical: header (numbered name, optional intro), its
  projects, then optional links to that vertical's social pages.
  Projects show as a two-column grid (one column on mobile; wide: true spans
  both), or with layout: 'carousel' as a swipeable row of slides. Every frame
  in a vertical shares one aspect ratio so the work lines up.
*/

const pad = (n) => String(n).padStart(2, '0');

export function Verticals({ job }) {
  const verticals = job.verticals.filter((v) => v.projects?.length);

  return (
    <div className="verticals">
      {verticals.map((v, vi) => (
        <section key={v.id} id={v.id} className="section vertical" aria-labelledby={`${v.id}-title`}>
          <header className="vertical__head">
            <div className="vertical__heading">
              <h2 id={`${v.id}-title`} className="vertical__name">
                <span className="vertical__index">{pad(vi + 1)}.</span> {v.name}
              </h2>
              {v.intro && <p className="t-body vertical__intro">{v.intro}</p>}
            </div>
          </header>

          {v.layout === 'carousel' ? (
            <Carousel vertical={v} />
          ) : (
            <ul className="vertical__grid">
              {v.projects.map((p, pi) => (
                <li key={pi} className={`project ${p.wide ? 'project--wide' : ''}`}>
                  <ProjectCard project={p} index={pi} vertical={v} />
                </li>
              ))}
            </ul>
          )}

          {v.social?.length > 0 && (
            <div className="vertical__social">
              <p className="t-mono t-muted">Follow {v.name}</p>
              <ul className="brands__links">
                {v.social.map((l) => (
                  <li key={l.label}>
                    <SocialLink link={l} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function ProjectCard({ project: p, index, vertical: v, aspect }) {
  return (
    <>
      <Media
        image={p.image}
        video={p.video}
        alt={`${p.title}, ${v.name}`}
        label={`${v.name} — Project ${index + 1}`}
        className={`project__media ${p.fit === 'contain' ? 'is-contain' : ''}`}
        style={{ aspectRatio: aspect || p.aspect || v.aspect || '4 / 5' }}
      />
      <div className="project__body">
        <p className="t-mono t-muted project__tag">
          <span>{v.name}</span>
          <span>{pad(index + 1)}</span>
        </p>
        <h3 className="project__title">{p.title}</h3>
        {p.description && <p className="t-body project__desc">{p.description}</p>}
      </div>
    </>
  );
}

/*
  Swipeable row of project slides.
  - Touch: native swipe with scroll-snap, one slide per swipe.
  - Trackpad: sideways swipes scroll the row (Lenis is told to leave them alone
    via data-lenis-prevent-horizontal); up/down still scrolls the page.
  - Mouse: drag the row. A flick or a drag past 15% of a slide moves one slide
    in that direction; a drag never counts as a click.
  - Arrow buttons and ←/→ keys (when the row has focus) move one slide.
  - Counter and progress bar follow the current slide.
  All slides use the vertical's aspect ratio (per-project wide/aspect are ignored),
  unless the vertical's aspect is 'natural': then each slide keeps its own
  project aspect, sharing one height (one width on phones).
*/
function Carousel({ vertical: v }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const settleTimer = useRef(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const count = v.projects.length;
  // aspect: 'natural' keeps every design's own shape (one height, widths follow the design)
  const natural = v.aspect === 'natural';

  const slides = () => [...(trackRef.current?.children || [])];
  const offsetOf = (i) => {
    const list = slides();
    return list[i] ? list[i].offsetLeft - list[0].offsetLeft : 0;
  };
  const clamp = (i) => Math.max(0, Math.min(count - 1, i));
  // the slide actually nearest the left edge (at the far end the counter shows the
  // last slide, but stepping and dragging must start from what is really there)
  const leftIndex = () => {
    const left = trackRef.current?.scrollLeft || 0;
    let nearest = 0;
    for (let i = 1; i < count; i += 1) {
      if (Math.abs(offsetOf(i) - left) < Math.abs(offsetOf(nearest) - left)) nearest = i;
    }
    return nearest;
  };

  // keep counter, progress and button states in sync with the scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () => {
      const left = track.scrollLeft;
      const max = track.scrollWidth - track.clientWidth;
      // at the far end, the last slide counts as current even if it can't reach the left edge
      const i = left >= max - 2 ? count - 1 : leftIndex();
      setIndex(i);
      setEdges({ start: left <= 2, end: left >= max - 2 });
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      clearTimeout(settleTimer.current);
    };
    // offsetOf only reads the DOM
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    // scrollBy, not scrollTo: Chrome drops smooth scrollTo on rows of mixed-width snap slides
    track.scrollBy({ left: Math.min(offsetOf(clamp(i)), max) - track.scrollLeft,
      // jump instantly for visitors who turn animations off
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };
  // one slide back or forward from where the row really is
  const step = (dir) => goTo(leftIndex() + dir);

  // mouse drag (touch and pen keep native swiping)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const track = trackRef.current;
    clearTimeout(settleTimer.current);
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      left: track.scrollLeft,
      from: leftIndex(),
      moved: false,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
    };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 5) return;
      // a real drag: follow the pointer even outside the row, and turn snapping off
      d.moved = true;
      trackRef.current.setPointerCapture(d.id);
      trackRef.current.classList.add('is-dragging');
    }
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT); // px per ms
    d.lastX = e.clientX;
    d.lastT = now;
    trackRef.current.scrollLeft = d.left - dx;
  };
  const endDrag = (e) => {
    const d = drag.current;
    if (!d || (e && e.pointerId !== d.id)) return;
    drag.current = null;
    if (!d.moved) return;
    const track = trackRef.current;
    if (track.hasPointerCapture?.(d.id)) track.releasePointerCapture(d.id);

    // decide the target: a flick or a drag past 15% of a slide moves one slide that way
    const dx = (e?.clientX ?? d.lastX) - d.x;
    const slideW = slides()[d.from]?.offsetWidth || track.clientWidth;
    let target = d.from;
    if (d.v < -0.3 || dx < -slideW * 0.15) target = d.from + Math.max(1, Math.round(-dx / slideW));
    else if (d.v > 0.3 || dx > slideW * 0.15) target = d.from - Math.max(1, Math.round(dx / slideW));
    goTo(target);

    // re-enable snapping only once the glide has finished, so it doesn't jump
    settleTimer.current = setTimeout(() => track.classList.remove('is-dragging'), 600);
    // swallow the click that follows a drag
    track.addEventListener('click', (ev) => ev.preventDefault(), { capture: true, once: true });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <div className={`carousel ${natural ? 'carousel--natural' : ''}`} role="region" aria-roledescription="carousel" aria-label={`${v.name} projects`}>
      <ul
        className="carousel__track"
        ref={trackRef}
        tabIndex={0}
        data-lenis-prevent-horizontal
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        {v.projects.map((p, pi) => (
          <li
            key={pi}
            className="project carousel__slide"
            aria-roledescription="slide"
            aria-label={`${pi + 1} of ${count}`}
            style={natural ? { '--ratio': p.aspect || '4 / 5' } : undefined}
          >
            <ProjectCard project={p} index={pi} vertical={v} aspect={natural ? p.aspect : v.aspect || '4 / 5'} />
          </li>
        ))}
      </ul>

      <div className="carousel__controls">
        <p className="t-mono carousel__count" aria-live="polite">
          {pad(index + 1)} <span className="t-muted">/ {pad(count)}</span>
        </p>
        <div className="carousel__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(index + 1) / count})` }} />
        </div>
        <div className="carousel__buttons">
          <button type="button" className="carousel__btn" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous project">
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" className="carousel__btn" onClick={() => step(1)} disabled={edges.end} aria-label="Next project">
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* "Explore the Brands": official pages per brand; '#' URLs show as placeholders */
export function Brands({ brands }) {
  return (
    <section className="section brands" aria-labelledby="brands-title">
      <h2 id="brands-title" className="t-h2-sm brands__title">
        {brands.heading}
      </h2>
      <ul className="brands__list">
        {brands.groups.map((g) => (
          <li key={g.name} className="brands__row">
            <p className="brands__name">{g.name}</p>
            <ul className="brands__links">
              {g.links.map((l) => (
                <li key={l.label}>
                  <SocialLink link={l} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* a social link; one still set to '#' shows as a muted, unclickable placeholder */
function SocialLink({ link }) {
  if (link.url && link.url !== '#') {
    return (
      <a className="brands__link" href={link.url} target="_blank" rel="noopener noreferrer">
        {link.label} <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <span className="brands__link is-pending" title="Add this URL in site.js">
      {link.label} <span className="t-mono">[Placeholder Link]</span>
    </span>
  );
}
