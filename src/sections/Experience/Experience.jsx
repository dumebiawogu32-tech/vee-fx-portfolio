import { useRef } from 'react';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { MOTION_OK, revealLines } from '../../lib/motion';
import { Media } from '../../components/ui/Media';
import { SmartLink } from '../../components/ui/SmartLink';
import { hasOwnPage } from '../../pages/CaseStudy/CaseStudy';
import './Experience.css';

export function Experience() {
  const { experience } = site;
  const rootRef = useRef(null);

  // white heading reveal, then the cards stagger up and their images unmask (§5.6)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(rootRef);
        revealLines(q('.exp__title')[0]);
        const grid = q('.exp__grid')[0];
        const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 85%', once: true } });
        tl.from(q('.exp-card'), { y: 120, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12 }).from(
          q('.exp-card__media'),
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut', stagger: 0.12 },
          0.25,
        );
      });
    },
    { scope: rootRef },
  );

  // cards marked hidden: true in site.js stay out until they're ready
  const visibleJobs = experience.items.filter((job) => !job.hidden);

  return (
    <section id="experience" className="section exp" aria-labelledby="exp-title" ref={rootRef}>
      <h2 id="exp-title" className="t-h2 exp__title">
        {experience.heading}
      </h2>

      <ol className={`exp__grid ${visibleJobs.length === 1 ? 'exp__grid--single' : ''}`}>
        {visibleJobs.map((job) => {
          // a role with its own page becomes a link to it
          const hasPage = hasOwnPage(job);
          // its designs are shown further down this page: the card scrolls there instead
          const designsHere = site.designs?.show && site.designs.from === job.slug;
          const Inner = hasPage ? SmartLink : 'div';
          return (
            <li key={job.company} className={`exp-card ${hasPage ? 'exp-card--link' : ''}`}>
              <Inner className="exp-card__inner" {...(hasPage ? { href: designsHere ? '#designs' : `/${job.slug}` } : {})}>
                <p className="t-mono t-muted exp-card__label">
                  <span>{job.label}</span>
                  <span>{job.period}</span>
                </p>
                <h3 className="exp-card__company">
                  {job.company.split(' ')[0]}{' '}
                  <span className="t-italic">{job.company.split(' ').slice(1).join(' ')}</span>
                </h3>
                <p className="exp-card__role t-mono">{job.role}</p>
                <p className="t-body exp-card__desc">{job.description}</p>
                <Media
                  image={job.image}
                  position={job.imagePosition}
                  alt={job.company}
                  label={`${job.company} Visual`}
                  className="exp-card__media"
                />
                {/* cards without a page keep an invisible copy so all images line up */}
                <span className={`exp-card__cta t-mono ${hasPage ? '' : 'is-spacer'}`} aria-hidden={!hasPage || undefined}>
                  {experience.viewLabel}
                </span>
              </Inner>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
