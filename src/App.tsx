import { useEffect, useRef } from 'react';
import { Footer, Nav, ToTop } from './components/Layout';
import { LightboxProvider } from './components/Lightbox';
import { About, Contact, Education, Experience, NotFound, Skills } from './components/Sections';
import { Home } from './components/Home';
import { Research, isStudy } from './components/Research';
import { Projects, projectById } from './components/Projects';
import { Metrics } from './components/Metrics';
import { GitHub } from './components/GitHub';
import { profile } from './data/profile';
import { sectionById } from './data/site';
import { usePath } from './lib/router';

const SITE = `${profile.name} — AI/ML Engineer`;
const DEFAULT_DESC =
  'Portfolio of Rahat Shahriar Reyad, AI/ML Engineer in Dhaka, Bangladesh — Bengali GraphRAG retrieval, satellite-based tree monitoring with U-Net, RAG pipelines and tested full-stack AI systems.';

function resolve(path: string) {
  const [section = '', sub, extra] = path.split('/').filter(Boolean);
  if (extra) return { section, view: <NotFound />, title: 'Not found', ok: false };
  switch (section) {
    case '':
      return { section, view: <Home />, title: '', ok: true };
    case 'research':
      if (!isStudy(sub)) break;
      return { section, view: <Research study={sub} />, title: sub === 'graphrag' ? 'Bengali GraphRAG — Research' : 'Research', ok: true };
    case 'projects': {
      if (sub && !projectById(sub)) break;
      return { section, view: <Projects openId={sub} />, title: sub ? `${projectById(sub)!.title} — Projects` : 'Projects', ok: true };
    }
    default: {
      if (sub) break;
      const views: Record<string, JSX.Element> = {
        about: <About />,
        skills: <Skills />,
        experience: <Experience />,
        metrics: <Metrics />,
        github: <GitHub />,
        education: <Education />,
        contact: <Contact />,
      };
      if (views[section]) return { section, view: views[section], title: sectionById(section)!.label, ok: true };
    }
  }
  return { section: '404', view: <NotFound />, title: 'Not found', ok: false };
}

export default function App() {
  const path = usePath();
  const { section, view, title } = resolve(path);
  const last = useRef<string | null>(null);

  // Scroll to top and move focus to the page heading when the section changes
  // (not when a project drawer or research tab changes inside the same section).
  useEffect(() => {
    if (last.current !== null && last.current !== section) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      document.getElementById('page-title')?.focus({ preventScroll: true });
    }
    last.current = section;
  }, [section]);

  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · NLP & RAG · Computer Vision`;
    const desc = sectionById(section)?.blurb;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc ? `${desc} ${DEFAULT_DESC}` : DEFAULT_DESC);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${profile.site}${path === '/' ? '/' : path}`);
  }, [title, section, path]);

  return (
    <LightboxProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Nav section={section} />
      <main id="main" key={section} className={`view view-${section || 'home'}`}>
        {view}
      </main>
      <Footer />
      <ToTop />
    </LightboxProvider>
  );
}
