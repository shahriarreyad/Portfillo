import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { about, building, education, experience, heroStats, profile, skills } from '../data/profile';
import { projects } from '../data/projects';
import { NAV, sectionById, type SectionId } from '../data/site';
import { useTypewriter } from '../hooks/useReveal';
import { Link } from '../lib/router';
import { ArrowRight, ArrowUpRight, Download } from './Icons';

/* ------------------------------------------------------------ Page head */
export function PageHead({ id, title, desc, aside }: { id: SectionId; title: ReactNode; desc?: ReactNode; aside?: ReactNode }) {
  const s = sectionById(id)!;
  return (
    <header className="page-head">
      <div>
        <div className="kicker mono">
          <span>{s.index}</span>
          <span>{s.label}</span>
        </div>
        <h1 className="page-title" id="page-title" tabIndex={-1}>
          {title}
        </h1>
      </div>
      {(desc || aside) && (
        <div className="page-desc">
          {desc && <p>{desc}</p>}
          {aside}
        </div>
      )}
    </header>
  );
}

/* ----------------------------------------------------------------- Home */
const KEY_SKILLS = ['Python', 'RAG & GraphRAG', 'Hybrid Retrieval', 'LLM Integration', 'U-Net Segmentation', 'Computer Vision', 'Google Earth Engine', 'FastAPI', 'React / Next.js', 'Oracle Database'];
const STAT_LINKS = ['/research/graphrag', '/research', '/metrics', '/projects/transitsense'];

export function Home() {
  const typed = useTypewriter(building);
  return (
    <div className="home wrap">
      <div className="home-top">
        <div className="home-intro">
          <p className="kicker mono">
            <span className="status-dot" aria-hidden /> Open to AI/ML roles · {profile.location}
          </p>
          <h1 className="home-name" id="page-title" tabIndex={-1}>
            Rahat Shahriar Reyad<span className="dot">.</span>
          </h1>
          <p className="home-roles">{profile.roles.join(' · ')}</p>
          <p className="home-summary">{profile.summary}</p>
          <p className="typing" aria-live="off">
            <span className="muted">currently building → </span>
            {typed}
            <span className="caret" aria-hidden />
          </p>
          <div className="cta-row">
            <Link className="btn btn-solid" to="/projects">
              View projects <ArrowRight size={14} />
            </Link>
            <Link className="btn btn-ghost" to="/research">
              Research
            </Link>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
              Resume <Download size={14} />
            </a>
          </div>
        </div>

        <aside className="card home-now" aria-label="Current roles">
          <span className="mono muted">Now</span>
          <ul>
            {experience.map((e) => (
              <li key={e.company}>
                <b>{e.role}</b>
                <span>{e.company}</span>
                <small className="mono">{e.period} · {e.type}</small>
              </li>
            ))}
            <li>
              <b>B.Sc. in CSE</b>
              <span>Daffodil International University</span>
              <small className="mono">{education[0].period}</small>
            </li>
          </ul>
          <div className="home-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </span>
          </div>
        </aside>
      </div>

      <div className="home-stats">
        {heroStats.map((s, i) => (
          <Link className="home-stat" key={s.label} to={STAT_LINKS[i]}>
            <b>{s.value}</b>
            <span>{s.label}</span>
            <small className="mono">{s.note}</small>
          </Link>
        ))}
      </div>

      <div className="home-skills">
        <span className="mono muted">Key skills</span>
        <div className="chips">
          {KEY_SKILLS.map((k) => (
            <span className="chip" key={k}>{k}</span>
          ))}
        </div>
        <Link to="/skills" className="text-link">All skills <ArrowRight size={12} /></Link>
      </div>

      <nav className="home-index" aria-label="Explore sections">
        {NAV.map((n) => (
          <Link key={n.id} to={`/${n.id}`} className="index-card">
            <span className="mono muted">{n.index}</span>
            <b>{n.label}</b>
            <span>{n.blurb}</span>
            <ArrowRight size={14} />
          </Link>
        ))}
      </nav>
    </div>
  );
}

/* ---------------------------------------------------------------- About */
export function About() {
  return (
    <div className="wrap">
      <PageHead id="about" title={<>About me<span className="dot">.</span></>} />
      <div className="about-grid">
        <aside className="about-side">
          <figure className="about-photo">
            <img src="/images/profile.webp" alt="Rahat Shahriar Reyad" width={720} height={720} />
          </figure>
          <dl className="facts">
            <div><dt className="mono">Currently</dt><dd>AI Developer · Fawz Biz Enterprises</dd></div>
            <div><dt className="mono">Also</dt><dd>AI/ML Developer · CSE Tech Center</dd></div>
            <div><dt className="mono">Studying</dt><dd>B.Sc. CSE · DIU · graduating April 2027</dd></div>
            <div><dt className="mono">Based in</dt><dd>{profile.location}</dd></div>
          </dl>
        </aside>
        <div>
          <p className="lead">{about.lead}</p>
          <div className="about-blocks">
            {about.blocks.map((b, i) => (
              <div key={b.title}>
                <span className="mono muted">0{i + 1}</span>
                <h2 className="h4">{b.title}</h2>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
          <div className="about-focus">
            <span className="mono muted">Focus areas</span>
            <div className="chips">
              {about.focus.map((f) => (
                <span className="chip" key={f}>{f}</span>
              ))}
            </div>
          </div>
          <div className="cta-row" style={{ marginTop: 24 }}>
            <Link className="btn btn-ghost btn-sm" to="/experience">Experience <ArrowRight size={13} /></Link>
            <Link className="btn btn-ghost btn-sm" to="/research">Research <ArrowRight size={13} /></Link>
            <Link className="btn btn-ghost btn-sm" to="/contact">Get in touch <ArrowRight size={13} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Skills */
// Research stacks are listed here so skills can point to where they are used.
const RESEARCH_STACKS = [
  { title: 'Sentinel (research)', to: '/research', stack: ['Python', 'CNN', 'U-Net', 'Google Earth Engine', 'GeoTIFF', 'Sentinel-1', 'Sentinel-2', 'NDVI', 'EVI', 'NBR', 'Model Training', 'Image Segmentation', 'Annotation', 'Labelling', 'Dataset Collection'] },
  { title: 'Bengali GraphRAG (research)', to: '/research/graphrag', stack: ['Python', 'GraphRAG', 'RAG', 'BM25', 'BGE-M3', 'E5', 'Reranking', 'Hybrid Retrieval', 'Recall@K Evaluation', 'Automated Testing'] },
];
const ALIASES: Record<string, string[]> = {
  'sentinel-1/2': ['sentinel-1', 'sentinel-2'],
  'oracle database 26ai': ['oracle database', 'sql'],
  'chromadb': ['semantic search', 'rag'],
  'sentencetransformers': ['semantic search'],
  'grok api': ['llm integration'],
  'efficientnetb4': ['cnn', 'computer vision', 'model training'],
  'tensorflow': ['deep learning', 'model training'],
  'nlp': ['text classification'],
  'annotation': ['annotation', 'labelling'],
};

function usedIn(items: string[]) {
  const want = new Set(items.map((i) => i.toLowerCase()));
  const hit = (stack: string[]) =>
    stack.some((s) => {
      const k = s.toLowerCase();
      return want.has(k) || (ALIASES[k] ?? []).some((a) => want.has(a));
    });
  const out: { title: string; to: string }[] = [];
  RESEARCH_STACKS.forEach((r) => hit(r.stack) && out.push({ title: r.title, to: r.to }));
  projects.filter((p) => p.kind !== 'concept').forEach((p) => hit(p.stack) && out.push({ title: p.title, to: `/projects/${p.id}` }));
  return out;
}

export function Skills() {
  // Items repeated from an earlier group (e.g. Python under Backend) don't drive the links again.
  const rows = useMemo(() => {
    const seen = new Set<string>();
    return skills.map((g) => {
      const own = g.items.filter((i) => !seen.has(i.toLowerCase()));
      g.items.forEach((i) => seen.add(i.toLowerCase()));
      return { ...g, used: usedIn(own) };
    });
  }, []);
  return (
    <div className="wrap">
      <PageHead
        id="skills"
        title={<>Technical skills<span className="dot">.</span></>}
        desc="Grouped by where I use them, with links to the work that uses each group. No self-rated percentages."
      />
      <div className="skills-grid">
        {rows.map((g, i) => (
          <section className="card skill-card" key={g.title} aria-labelledby={`sk-${i}`}>
            <header>
              <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="h4" id={`sk-${i}`}>{g.title}</h2>
            </header>
            <div className="chips">
              {g.items.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
            {g.used.length > 0 && (
              <p className="used-in">
                <span className="mono">Used in</span>{' '}
                {g.used.slice(0, 4).map((u, j) => (
                  <span key={u.to}>
                    {j > 0 && ', '}
                    <Link to={u.to}>{u.title}</Link>
                  </span>
                ))}
                {g.used.length > 4 && <span className="muted"> +{g.used.length - 4} more</span>}
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- Experience */
export function Experience() {
  return (
    <div className="wrap">
      <PageHead
        id="experience"
        title={<>Experience<span className="dot">.</span></>}
        desc="Two concurrent roles across NLP and computer vision. CSE Tech Center is a concern of Fawz Biz Enterprises."
      />
      <div className="timeline">
        {experience.map((e) => (
          <article className="exp" key={e.company}>
            <div className="exp-when">
              <b>{e.period}</b>
              <span className="mono muted">{e.type}</span>
            </div>
            <div className="exp-axis" aria-hidden><i /></div>
            <div className="card exp-card">
              <div className="exp-top">
                <div>
                  <h2 className="h3">{e.role}</h2>
                  <div className="company">{e.company} · {e.location}</div>
                  {e.note && <div className="note">{e.note}</div>}
                </div>
                <span className="badge tone-live"><span className="pulse" /> Current</span>
              </div>
              <ul className="dash-list two">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="chips">
                {e.tags.map((t) => (
                  <span className="chip" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Education */
export function Education() {
  return (
    <div className="wrap">
      <PageHead id="education" title={<>Education<span className="dot">.</span></>} />
      <div className="edu-list">
        {education.map((e, i) => (
          <article className="card edu" key={e.degree}>
            <span className="mono muted idx">0{i + 1}</span>
            <div>
              <h2 className="h3">{e.degree}</h2>
              <div className="school">{e.school}</div>
              <div className="mono muted detail">{e.detail}</div>
            </div>
            <span className="mono period">{e.period}</span>
            <div className="score">
              <b>{e.score}</b>
              <span className="mono">{e.scale}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Contact */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const links = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'Phone', v: profile.phone, href: profile.phoneHref },
    { k: 'LinkedIn', v: 'rahat-shahriar-reyad', href: profile.linkedin },
    { k: 'GitHub', v: '@shahriarreyad', href: profile.github },
    { k: 'Resume', v: 'Download PDF', href: profile.resume },
  ];

  return (
    <div className="wrap">
      <PageHead
        id="contact"
        title={<>Let’s build something<span className="dot">.</span></>}
        desc="Open to AI/ML engineering roles, research collaboration and RAG or computer-vision projects. Email is the fastest way to reach me."
      />
      <div className="contact-grid">
        <div className="contact-list">
          {links.map((l) => (
            <a key={l.k} href={l.href} target={l.href.startsWith('http') || l.k === 'Resume' ? '_blank' : undefined} rel="noreferrer">
              <span className="mono">{l.k}</span>
              <span>{l.v}</span>
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <form className="card form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Leave empty <input name="bot-field" />
            </label>
          </p>
          <div className="form-row">
            <div className="field">
              <label className="mono" htmlFor="f-name">Name</label>
              <input id="f-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label className="mono" htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" required autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label className="mono" htmlFor="f-msg">Message</label>
            <textarea id="f-msg" name="message" required />
          </div>
          <div className="form-foot">
            <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={14} />
            </button>
            <span className="form-status" role="status">
              {status === 'sent' && 'Thanks — your message was sent.'}
              {status === 'error' && (
                <>Couldn’t send here. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>
              )}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- 404 */
export function NotFound() {
  return (
    <div className="wrap notfound">
      <p className="kicker mono">404</p>
      <h1 className="page-title" id="page-title" tabIndex={-1}>This page doesn’t exist<span className="dot">.</span></h1>
      <p className="muted">The link may be outdated. Pick a section instead:</p>
      <div className="chips">
        <Link className="chip" to="/">Home</Link>
        {NAV.map((n) => (
          <Link className="chip" key={n.id} to={`/${n.id}`}>{n.label}</Link>
        ))}
      </div>
    </div>
  );
}
