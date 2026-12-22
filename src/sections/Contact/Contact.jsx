import { useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp } from '../../lib/motion';
import { SmartLink } from '../../components/ui/SmartLink';
import { useLocalTime } from '../../hooks/useLocalTime';
import './Contact.css';

function Clock() {
  const { footer } = site;
  const time = useLocalTime(footer.timeZone);
  return (
    <p className="footer__clock t-mono">
      <span>{footer.city}</span>
      <time aria-live="off">{time}</time>
      <span>{footer.gmtLabel}</span>
    </p>
  );
}

export function Contact() {
  const { contact, footer } = site;
  const rootRef = useRef(null);

  // big heading reveal, pills slide in from the left (§5.8), socials and footer rise
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(rootRef);
        revealLines(q('.contact__title')[0], { stagger: 0.12 });
        revealUp(q('.contact__pill'), { x: -100, y: 0, stagger: 0.1, duration: 1.2, trigger: q('.contact__row')[0] });
        revealUp(q('.contact__social'), { y: 20, stagger: 0.06, delay: 0.2, trigger: q('.contact__row')[0] });
        revealUp(q('.footer__col'), { y: 24, stagger: 0.1, start: 'top 98%' });
      });
    },
    { scope: rootRef },
  );

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title" ref={rootRef}>
      <div className="contact__top">
        <h2 id="contact-title" className="t-h2 contact__title">
          {contact.heading}
        </h2>

        <div className="contact__row">
          <ul className="contact__pills">
            {contact.links.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="contact__pill t-serif" {...(l.title ? { title: l.title, 'aria-label': l.title } : {})}>
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>

          <ul className="contact__socials" aria-label="Social links">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <SmartLink href={s.href} className="contact__social">
                  {s.label} ↗
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer">
        <div className="footer__col">
          <SmartLink href="#top" className="footer__top t-mono t-muted">
            Back to Top ↑
          </SmartLink>
          <Clock />
        </div>
        <div className="footer__col t-mono">
          {footer.availability.map((line, i) => (
            <p key={line} className={i === 0 ? 't-muted' : ''}>
              {line}
            </p>
          ))}
        </div>
        <div className="footer__col footer__col--right t-mono">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
