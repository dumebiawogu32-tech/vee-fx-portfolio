import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { site } from '../../content/site';
import { Button } from '../../components/ui/Button';
import { Marquee } from '../../components/Marquee/Marquee';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp, revealWords } from '../../lib/motion';
import './Capabilities.css';

export function Capabilities() {
  const { capabilities, cta } = site;
  const [openIndex, setOpenIndex] = useState(-1);
  const rootRef = useRef(null);

  /*
    Heading line reveal, intro paragraph word by word (docs §10), CTA rise.
    Desktop: the list column slides in from ~150px right as one block.
    Mobile: accordion rows rise in one after another.
  */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(rootRef);
      mm.add(MOTION_OK, () => {
        revealLines(q('#caps-title')[0]);
        if (q('.caps__intro')[0]) revealWords(q('.caps__intro')[0], { delay: 0.2 });
        revealUp(q('.caps__left .btn'), { y: 20, delay: 0.5 });
        revealUp(q('.marquee'), { y: 30, start: 'top 95%' });
      });
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from(q('.caps__list'), {
          x: 150,
          autoAlpha: 0,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('.caps__list')[0], start: 'top 85%', once: true },
        });
      });
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        revealUp(q('.caps__item'), { y: 24, stagger: 0.07, trigger: q('.caps__list')[0] });
      });
    },
    { scope: rootRef },
  );

  return (
    <section id="capabilities" className="caps" aria-labelledby="caps-title" ref={rootRef}>
      <div className="section caps__inner">
        <div className="caps__left">
          <h2 id="caps-title" className="t-h2">
            {capabilities.heading}
          </h2>
          {(capabilities.introLead || capabilities.intro) && (
            <p className="caps__intro">
              {capabilities.introLead && <strong>{capabilities.introLead} </strong>}
              {capabilities.intro}
            </p>
          )}
          <Button href={cta.href}>{cta.label}</Button>
        </div>

        <ol className="caps__list">
          {capabilities.items.map((item, i) => {
            const open = openIndex === i;
            return (
              <li key={item.title} className={`caps__item ${open ? 'is-open' : ''}`}>
                <button
                  className="caps__row"
                  aria-expanded={open}
                  aria-controls={`cap-${i}`}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                >
                  <span className="caps__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="caps__name">{item.title}</span>
                  <Plus className="caps__plus" size={18} strokeWidth={1.25} aria-hidden="true" />
                </button>
                <div id={`cap-${i}`} className="caps__desc" role="region">
                  <p>{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <Marquee items={capabilities.marquee} />
    </section>
  );
}
