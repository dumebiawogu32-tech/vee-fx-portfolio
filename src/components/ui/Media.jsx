import { useEffect, useRef, useState } from 'react';
import './ui.css';

/**
 * Image / looping video / labelled placeholder.
 * Shows a clearly marked placeholder when no asset has been supplied yet.
 */
export function Media({ image, video, alt = '', label = 'Image', className = '', style, position, children }) {
  return (
    <div className={`media ${className}`} style={style}>
      {video ? (
        <LazyVideo src={video} poster={image} alt={alt} />
      ) : image ? (
        <img src={image} alt={alt} loading="lazy" decoding="async" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <div className="placeholder" role="img" aria-label={`Placeholder: ${label}`}>
          [Placeholder]
          <br />
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

/*
  Silent looping preview that only downloads once it comes near the screen,
  and pauses while it's off screen, so the page doesn't fetch every video at
  load. Until then (and always, for people who ask for reduced motion) the
  poster image shows instead.
*/
function LazyVideo({ src, poster, alt }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    el.muted = true;
    el.setAttribute('muted', '');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('IntersectionObserver' in window)) {
      if (!still) setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          el.play?.().catch(() => {});
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster || undefined}
      autoPlay={near}
      muted
      loop
      playsInline
      preload={near ? 'auto' : 'none'}
      aria-label={alt}
    />
  );
}
