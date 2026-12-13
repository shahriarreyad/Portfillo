import type { ReactNode } from 'react';
import { about, building, education, experience, heroStats, profile, skills } from '../data/profile';
import { projects } from '../data/projects';
import { useTypewriter } from '../hooks/useReveal';
import { Link } from '../lib/router';
import { ArrowRight, ArrowUpRight, Download, GitHubMark } from './Icons';

// Landing page: a short overview. Every block links to the full section page.

const STAT_LINKS = ['/research/graphrag', '/research', '/metrics', '/projects/transitsense'];
const FEATURED = ['recovery-guardian', 'clusterone', 'newslens'];
const SKILL_GROUPS = ['AI & Machine Learning', 'LLM & NLP', 'Information Retrieval', 'Backend', 'Geospatial', 'Programming'];

function HomeSection({ kicker, title, more, children }: { kicker: string; title: string; more?: { to: string; label: string }; children: ReactNode }) {
  return (
    <section className="h-sec" aria-label={title}>
      <header className="h-sec-head">
        <div>
          <span className="mono kicker-sm">{kicker}</span>
          <h2 className="h3">{title}</h2>
        </div>
        {more && (
          <Link to={more.to} className="text-link">
            {more.label} <ArrowRight size={12} />
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}

export function Home() {
  const typed = useTypewriter(building);
  const featured = FEATURED.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  const groups = SKILL_GROUPS.map((t) => skills.find((g) => g.title === t)!).filter(Boolean);
  const uni = education[0];

  return (
    <div className="home wrap">
      {/* ---------------- Hero */}
      <section className="hero2" aria-label="Introduction">
        <div className="hero2-copy">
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
            <Link className="btn btn-solid" to="/about">
              View full profile <ArrowRight size={14} />
            </Link>
            <Link className="btn btn-ghost" to="/projects">
              Explore projects
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Contact me
            </Link>
          </div>
          <div className="hero2-social mono">
            <a href={profile.github} target="_blank" rel="noreferrer"><GitHubMark size={12} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={11} /></a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume <Download size={11} /></a>
          </div>
        </div>
        <figure className="hero2-photo">
          <img src="/images/profile.webp" alt="Rahat Shahriar Reyad" width={720} height={720} fetchPriority="high" />
          <figcaption>
            <span className="mono muted">Based in</span>
            <b>{profile.location}</b>
          </figcaption>
        </figure>
      </section>

      <div className="home-stats">
        {heroStats.map((s, i) => (
          <Link className="home-stat" key={s.label} to={STAT_LINKS[i]}>
            <b>{s.value}</b>
            <span>{s.label}</span>
            <small className="mono">{s.note}</small>
          </Link>
        ))}
      </div>

      {/* ---------------- About + Education */}
      <div className="h-two">
        <HomeSection kicker="About" title="About me" more={{ to: '/about', label: 'Full profile' }}>
          <p className="h-text">{about.lead}</p>
          <div className="chips" style={{ marginTop: 12 }}>
            {about.focus.map((f) => (
              <span className="chip" key={f}>{f}</span>
            ))}
          </div>
        </HomeSection>

        <HomeSection kicker="Education" title="Education" more={{ to: '/education', label: 'All education' }}>
          <div className="card h-edu">
            <div>
              <b>{uni.degree}</b>
              <span>{uni.school}</span>
              <small className="mono">{uni.period} · {uni.detail.split(' · ')[0]}</small>
            </div>
            <div className="h-edu-score">
              <b>{uni.score}</b>
              <span className="mono">{uni.scale}</span>
            </div>
          </div>
        </HomeSection>
      </div>

      {/* ---------------- Skills */}
      <HomeSection kicker="Skills" title="Core skills" more={{ to: '/skills', label: 'All skills' }}>
        <div className="h-skills">
          {groups.map((g) => (
            <div className="h-skill" key={g.title}>
              <span className="mono">{g.title}</span>
              <p>{g.items.slice(0, 5).join(' · ')}</p>
            </div>
          ))}
        </div>
      </HomeSection>

      {/* ---------------- Featured projects */}
      <HomeSection kicker="Projects" title="Featured projects" more={{ to: '/projects', label: `All ${projects.length + 6} projects` }}>
        <div className="h-projects">
          {featured.map((p) => (
            <Link to={`/projects/${p.id}`} className="card h-proj" key={p.id}>
              <div className="h-proj-img">
                <img src={p.gallery![0].src} alt={`${p.title} — ${p.gallery![0].caption}`} loading="lazy" decoding="async" />
              </div>
              <div className="h-proj-body">
                <span className="mono muted">{p.category.split(' · ')[0]}</span>
                <b>{p.title}</b>
                <p>{p.subtitle}</p>
                <span className={`badge tone-${p.tone}`}>{p.status}</span>
              </div>
            </Link>
          ))}
        </div>
      </HomeSection>

      {/* ---------------- Research & experience */}
      <div className="h-two">
        <HomeSection kicker="Research" title="Research" more={{ to: '/research', label: 'Full research' }}>
          <div className="h-list">
            <Link to="/research" className="h-row">
              <div>
                <b>Sentinel</b>
                <span>Satellite-based tree monitoring for Bangladesh · U-Net on Sentinel-1/2</span>
              </div>
              <em className="mono">144,391 grid cells</em>
            </Link>
            <Link to="/research/graphrag" className="h-row">
              <div>
                <b>Bengali GraphRAG</b>
                <span>Low-resource retrieval and question answering · hybrid BM25 + dense + graph</span>
              </div>
              <em className="mono">Recall@10 0.943</em>
            </Link>
          </div>
        </HomeSection>

        <HomeSection kicker="Experience" title="Experience" more={{ to: '/experience', label: 'Full experience' }}>
          <div className="h-list">
            {experience.map((e) => (
              <Link to="/experience" className="h-row" key={e.company}>
                <div>
                  <b>{e.role} · {e.company}</b>
                  <span>{e.tags.slice(0, 4).join(' · ')}</span>
                </div>
                <em className="mono">{e.period.replace(' — Present', ' →')}</em>
              </Link>
            ))}
          </div>
        </HomeSection>
      </div>

      {/* ---------------- Contact */}
      <section className="card h-contact" aria-label="Contact">
        <div>
          <span className="mono kicker-sm">Contact</span>
          <h2 className="h3">Let’s work together</h2>
          <p className="muted">Open to AI/ML engineering roles, research collaboration and RAG or computer-vision projects.</p>
        </div>
        <div className="h-contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.phoneHref}>{profile.phone}</a>
          <span>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
          <Link className="btn btn-solid btn-sm" to="/contact" style={{ justifySelf: 'start', marginTop: 6 }}>
            Contact me <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
