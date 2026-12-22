import { site } from './content/site';
import { SmoothScroll } from './lib/SmoothScroll';
import { Router, useRouter } from './lib/router';
import { Grain } from './components/ui/Grain';
import { Nav } from './components/Nav/Nav';
import { Cover } from './sections/Cover/Cover';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Works } from './sections/Works/Works';
import { Capabilities } from './sections/Capabilities/Capabilities';
import { Experience } from './sections/Experience/Experience';
import { Experiments } from './sections/Experiments/Experiments';
import { Designs } from './sections/Designs/Designs';
import { Contact } from './sections/Contact/Contact';
import { CaseStudy, rolesWithPages } from './pages/CaseStudy/CaseStudy';

function Pages() {
  const { path } = useRouter();
  // "/konga" etc. open that role's page; any other path shows the home page
  const job = rolesWithPages().find((j) => path === `/${j.slug}`);

  return (
    <>
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" key={job ? job.slug : 'home'}>
        {job ? (
          <CaseStudy job={job} />
        ) : (
          <>
            <Cover />
            {site.hero.show && <Hero />}
            <About />
            {/* AI video first, then Experience (Konga) and its designs (user, 2026-12-21) */}
            {site.works.show && <Works />}
            {site.experience.show && <Experience />}
            {site.designs.show && <Designs />}
            <Capabilities />
            {site.experiments.show && <Experiments />}
          </>
        )}
      </main>
      <Contact />
      <Grain />
    </>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <Router>
        <Pages />
      </Router>
    </SmoothScroll>
  );
}
