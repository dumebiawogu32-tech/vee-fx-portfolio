import { useEffect, useState } from 'react';
import { site } from '../../content/site';
import { useHideOnScroll } from '../../hooks/useScrollDirection';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import { SmartLink } from '../ui/SmartLink';
import { Button } from '../ui/Button';
import './Nav.css';

export function Nav() {
  // the Work link only shows while the Selected Work section is switched on
  const navItems = site.nav.filter((item) => item.href !== '#work' || site.works.show);
  const hiddenOnScroll = useHideOnScroll();
  const [open, setOpen] = useState(false);
  const { lenis } = useSmoothScroll();

  // Lock scrolling while the mobile menu is open; close on Escape.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis]);

  const close = () => setOpen(false);
  const hidden = hiddenOnScroll && !open;

  return (
    <header className={`nav ${hidden ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__bar">
        <SmartLink href="#top" className="nav__brand t-mono" onClick={close}>
          {site.navName}
        </SmartLink>

        <nav className="nav__links" aria-label="Primary">
          {navItems.map((item) => (
            <SmartLink key={item.href} href={item.href} className="nav__link t-mono">
              {item.label}
            </SmartLink>
          ))}
          <Button href={site.cta.href}>{site.cta.label}</Button>
        </nav>

        <button
          className="nav__toggle t-mono"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="mobile-menu" className="menu" aria-hidden={!open} inert={open ? undefined : ''}>
        <ul className="menu__links">
          {navItems.map((item, i) => (
            <li key={item.href} style={{ '--i': i }}>
              <SmartLink href={item.href} onClick={close}>
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>
        <ul className="menu__socials">
          {site.contact.socials.map((s, i) => (
            <li key={s.label} style={{ '--i': i + navItems.length }}>
              <SmartLink href={s.href}>{s.label} ↗</SmartLink>
            </li>
          ))}
        </ul>
        <div className="menu__cta" style={{ '--i': navItems.length + site.contact.socials.length }}>
          <Button href={site.cta.href} onClick={close}>
            {site.cta.label}
          </Button>
        </div>
      </div>
      <div className="menu__scrim" onClick={close} aria-hidden="true" />
    </header>
  );
}
