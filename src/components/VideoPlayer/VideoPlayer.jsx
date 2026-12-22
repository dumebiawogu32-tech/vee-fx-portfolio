import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import './VideoPlayer.css';

/**
 * Pop-up player for the full-quality version of a video, with sound and controls.
 * Closes with the X button, Escape, or a click outside the video. While open the
 * page behind it doesn't scroll; on close, focus returns to the card that opened it.
 */
export function VideoPlayer({ item, onClose }) {
  const { lenis } = useSmoothScroll();
  const closeRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const opener = document.activeElement;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // keep keyboard focus inside the player
      if (e.key === 'Tab') {
        const focusable = [closeRef.current, videoRef.current].filter(Boolean);
        const i = focusable.indexOf(document.activeElement);
        e.preventDefault();
        const next = e.shiftKey ? i - 1 : i + 1;
        focusable[(next + focusable.length) % focusable.length].focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lenis?.start();
      opener?.focus?.({ preventScroll: true });
    };
  }, [item, lenis, onClose]);

  if (!item) return null;
  const vertical = item.aspect && item.aspect.replace(/\s/g, '').startsWith('9/');

  return createPortal(
    <div
      className="player"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`player__frame ${vertical ? 'player__frame--vertical' : ''}`} style={{ aspectRatio: item.aspect }}>
        <video
          ref={videoRef}
          className="player__video"
          controls
          autoPlay
          playsInline
          poster={item.image || undefined}
          aria-label={item.title}
        >
          {item.film.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      </div>
      <p className="player__title t-mono">{item.title}</p>
      <button ref={closeRef} type="button" className="player__close" onClick={onClose} aria-label="Close video">
        <X size={22} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>,
    document.body,
  );
}
