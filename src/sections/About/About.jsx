import { useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp, revealWords } from '../../lib/motion';
import { Media } from '../../components/ui/Media';
import './About.css';

export function About() {
  const { about } = site;
  const rootRef = useRef(null);

  // label + portrait rise, the statement reveals line by line, body copy word by word
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(rootRef);
        revealUp(q('.about__aside > *'), { y: 40, stagger: 0.12 });
        gsap.from(q('.about__portrait'), {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.3,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: q('.about__portrait')[0], start: 'top 88%', once: true },
        });
        revealLines(q('.about__statement')[0], { stagger: 0.08 });
        q('.about__para').forEach((p) => revealWords(p, { start: 'top 90%' }));
      });
    },
    { scope: rootRef },
  );

  return (
    <section id="about" className="section about" aria-labelledby="about-title" ref={rootRef}>
      <div className="about__aside">
        <p className="t-mono t-muted">({about.label})</p>
        <Media image={about.portrait} alt={`Portrait of ${site.navName}`} label="Portrait" className="about__portrait" />
      </div>

      <div className="about__main">
        <h2 id="about-title" className="about__statement">
          {about.statement}
        </h2>
        <div className="about__body">
          {about.body.map((p, i) => (
            <p key={i} className="t-body about__para" data-word-fill>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
