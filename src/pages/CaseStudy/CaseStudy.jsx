import { useEffect, useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines, revealUp } from '../../lib/motion';
import { Media } from '../../components/ui/Media';
import { SmartLink } from '../../components/ui/SmartLink';
import { Verticals, Brands } from './Verticals';
import './CaseStudy.css';

/** A role has its own page when it has a slug plus a gallery or verticals with projects. */
export const hasOwnPage = (j) =>
  Boolean(j.slug && (j.gallery?.length || j.verticals?.some((v) => v.projects?.length)));

export const rolesWithPages = () => site.experience.items.filter(hasOwnPage);

/*
  A role's own page (e.g. /konga): back link, role details, then a gallery of
  designs. Each piece unmasks from the bottom as it scrolls into view.
*/
export function CaseStudy({ job }) {
  const rootRef = useRef(null);
  const [first, ...rest] = job.company.split(' ');

  const pages = rolesWithPages();
  const next = pages.length > 1 ? pages[(pages.indexOf(job) + 1) % pages.length] : null;

  useEffect(() => {
    document.title = `${job.company} — ${site.navName}`;
    return () => {
      document.title = site.seo.title;
    };
  }, [job]);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(rootRef);
        revealUp(q('.case__top > *'), { y: 20, stagger: 0.08, start: 'top 100%', delay: 0.5 });
        revealLines(q('.case__title')[0], { start: 'top 100%', delay: 0.55 });
        revealUp(q('.case__meta > *'), { y: 30, stagger: 0.1, start: 'top 100%', delay: 0.8 });
        q('.case__item, .project').forEach((item) => {
          gsap.from(item.querySelector('.case__media, .project__media'), {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.3,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: item, start: 'top 90%', once: true },
          });
        });
        // each caption and vertical header reveals on its own as it scrolls in
        q('.project__body').forEach((el) => revealUp(el, { y: 30, start: 'top 95%', delay: 0.2 }));
        q('.vertical__name').forEach((el) => revealLines(el));
        q('.vertical__head').forEach((h) =>
          revealUp(h.querySelectorAll('.vertical__intro'), { y: 20, trigger: h, start: 'top 90%' }),
        );
        if (job.brands) {
          revealLines(q('.brands__title')[0]);
          revealUp(q('.brands__row'), { y: 30, stagger: 0.08, start: 'top 92%' });
        }
        q('.vertical__social').forEach((el) => revealUp(el, { y: 30, start: 'top 95%' }));
        if (next) revealLines(q('.case__next-name')[0], { trigger: q('.case__next')[0] });
      });
    },
    { scope: rootRef, dependencies: [job] },
  );

  return (
    <article className="case" ref={rootRef}>
      <header className="section case__head">
        <div className="case__top t-mono">
          <SmartLink href={site.experience.show ? "/#experience" : "/#designs"} className="case__back">
            ← Back to Experience
          </SmartLink>
          <p className="t-muted">
            {job.label} / {job.period}
          </p>
        </div>

        <h1 className="t-h2 case__title">
          {first} <span className="t-italic">{rest.join(' ')}</span>
        </h1>

        <div className="case__meta">
          <p className="t-mono case__role">{job.role}</p>
          <div>
            {/* pageIntro paragraphs if given (first one larger), otherwise the card description */}
            {(job.pageIntro || [job.description]).map((text, i) => (
              <p key={i} className={i === 0 ? 't-intro case__intro' : 't-body case__intro case__intro--more'}>
                {text}
              </p>
            ))}
            {job.verticals && (
              <nav className="case__jump" aria-label="Business verticals">
                {job.verticals
                  .filter((v) => v.projects?.length)
                  .map((v) => (
                    <SmartLink key={v.id} href={`#${v.id}`} className="case__chip t-mono">
                      {v.name}
                    </SmartLink>
                  ))}
              </nav>
            )}
          </div>
        </div>
      </header>

      {job.verticals && <Verticals job={job} />}

      {job.gallery?.length > 0 && (
      <section className="section case__gallery" aria-label={`${job.company} designs`}>
        <ul className="case__grid">
          {job.gallery.map((g, i) => (
            <li key={i} className={`case__item ${g.wide ? 'case__item--wide' : ''}`}>
              <Media
                image={g.image}
                video={g.video}
                alt={g.caption || `${job.company} design ${i + 1}`}
                label={`${job.company} Design ${i + 1}`}
                className="case__media"
                style={{ aspectRatio: g.aspect || '4 / 3' }}
              />
              {g.caption && <p className="t-mono t-muted case__caption">{g.caption}</p>}
            </li>
          ))}
        </ul>
      </section>
      )}

      {job.brands && <Brands brands={job.brands} />}

      {next && (
        <nav className="section case__next" aria-label="Next role">
          <SmartLink href={`/${next.slug}`} className="case__next-link">
            <span className="t-mono t-muted">Next Role</span>
            <span className="t-h2-sm case__next-name">{next.company}</span>
          </SmartLink>
        </nav>
      )}
    </article>
  );
}
