import { useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp } from '../../lib/motion';
import { SmartLink } from '../../components/ui/SmartLink';
import { Verticals } from '../../pages/CaseStudy/Verticals';
import '../../pages/CaseStudy/CaseStudy.css';
import './Designs.css';

/*
  Design work from one role (Konga), shown on the home page: a heading, jump
  links to each business vertical, then the verticals themselves (grids and
  carousels, each with its Instagram link) — the same blocks as the /konga page.
*/
export function Designs() {
  const { designs } = site;
  const job = site.experience.items.find((j) => j.slug === designs.from);
  const rootRef = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(rootRef);
        revealLines(q('.designs__title')[0]);
        revealUp(q('.designs__lead > *'), { y: 24, stagger: 0.08, trigger: q('.designs__head')[0] });
        q('.project').forEach((item) => {
          gsap.from(item.querySelector('.project__media'), {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.3,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: item, start: 'top 90%', once: true },
          });
        });
        q('.project__body').forEach((el) => revealUp(el, { y: 30, start: 'top 95%', delay: 0.2 }));
        q('.vertical__name').forEach((el) => revealLines(el));
        q('.vertical__head').forEach((h) =>
          revealUp(h.querySelectorAll('.vertical__intro'), { y: 20, trigger: h, start: 'top 90%' }),
        );
        q('.vertical__social').forEach((el) => revealUp(el, { y: 30, start: 'top 95%' }));
      });
    },
    { scope: rootRef },
  );

  if (!job?.verticals) return null;
  const verticals = job.verticals.filter((v) => v.projects?.length);

  return (
    <div id="designs" className="designs" ref={rootRef}>
      <header className="section designs__head">
        <h2 className="t-h2 designs__title">{designs.heading}</h2>
        <div className="designs__lead">
          {designs.intro && <p className="t-body designs__intro">{designs.intro}</p>}
          <nav className="case__jump" aria-label={`${job.company} business verticals`}>
            {verticals.map((v) => (
              <SmartLink key={v.id} href={`#${v.id}`} className="case__chip t-mono">
                {v.name}
              </SmartLink>
            ))}
          </nav>
        </div>
      </header>
      <Verticals job={job} />
    </div>
  );
}
