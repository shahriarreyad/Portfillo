import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { otherProjects, projects, type Kind, type Project } from '../data/projects';
import { Link, navigate, previousPath } from '../lib/router';
import { ArrowRight, ArrowUpRight, Close, GitHubMark } from './Icons';
import { Gallery, useLightbox } from './Lightbox';
import { DetailVisual } from './ProjectVisuals';
import { PageHead } from './Sections';

const FILTERS: { key: 'all' | Kind; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'system', label: 'Systems' },
  { key: 'data', label: 'Data engineering' },
  { key: 'research', label: 'Models' },
  { key: 'concept', label: 'Concept' },
];

export const repoLabel: Record<string, string> = {
  public: 'Public repo',
  private: 'Private repo',
  local: 'Not public',
  none: 'No repo',
};

const repoTone: Record<string, string> = { public: 'tone-live', private: 'tone-plan', local: '', none: '' };

function Badges({ p }: { p: Project }) {
  return (
    <div className="badges">
      <span className={`badge tone-${p.tone}`}>{p.status}</span>
      <span className={`badge soft ${repoTone[p.repo.visibility]}`}>{repoLabel[p.repo.visibility]}</span>
    </div>
  );
}

function Card({ p }: { p: Project }) {
  const cover = p.gallery?.[0];
  const to = `/projects/${p.id}`;
  const extra = p.stack.length - 4;
  return (
    <article className="card proj-card">
      <Link to={to} className="proj-media" tabIndex={-1} aria-hidden="true">
        {cover ? <img src={cover.src} alt="" loading="lazy" decoding="async" /> : <span className="mono muted">No screenshot</span>}
        {p.gallery && p.gallery.length > 1 && <span className="count mono">{p.gallery.length} images</span>}
      </Link>
      <div className="proj-body">
        <span className="mono muted">{p.index} · {p.category}</span>
        <h2 className="h4">
          <Link to={to}>{p.title}</Link>
        </h2>
        <p className="proj-sum">{p.summary}</p>
        <Badges p={p} />
        {p.metrics && (
          <div className="proj-metrics">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className="proj-stack mono">
          {p.stack.slice(0, 4).join(' · ')}
          {extra > 0 && <span className="muted"> +{extra}</span>}
        </div>
        <div className="proj-foot">
          <Link to={to} className="text-link">
            Details & screenshots <ArrowRight size={12} />
          </Link>
          {p.links?.map((l) => (
            <a key={l.href} className="text-link muted-link" href={l.href} target="_blank" rel="noreferrer">
              {l.label.replace('Audit & presentation repo', 'Repo').replace('Repository', 'Repo')} <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Drawer({ p }: { p: Project }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const i = projects.findIndex((x) => x.id === p.id);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const close = useCallback(() => {
    if (previousPath() === '/projects') history.back();
    else navigate('/projects');
  }, []);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    panelRef.current?.scrollTo({ top: 0 });
  }, [p.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <>
      <div className="drawer-backdrop" onClick={close} aria-hidden />
      <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={panelRef}>
        <div className="drawer-bar">
          <span className="mono muted">Project {p.index} / {projects.length + 2}</span>
          <div className="drawer-nav">
            <Link to={`/projects/${prev.id}`} className="btn btn-ghost btn-xs" aria-label={`Previous project: ${prev.title}`}>← Prev</Link>
            <Link to={`/projects/${next.id}`} className="btn btn-ghost btn-xs" aria-label={`Next project: ${next.title}`}>Next →</Link>
            <button className="icon-btn" onClick={close} ref={closeRef} aria-label="Close project details">
              <Close />
            </button>
          </div>
        </div>
        <div className="drawer-body">
          <header>
            <span className="mono muted">{p.category}</span>
            <h2 className="drawer-title" id="drawer-title">
              {p.title}<span className="dot">.</span>
            </h2>
            <p className="drawer-sub">{p.subtitle}</p>
            <Badges p={p} />
            <p className="drawer-summary">{p.summary}</p>
            {p.links && p.links.length > 0 && (
              <div className="cta-row">
                {p.links.map((l, j) => (
                  <a key={l.href} className={`btn btn-sm ${j === 0 ? 'btn-solid' : 'btn-ghost'}`} href={l.href} target="_blank" rel="noreferrer">
                    {l.href.includes('github.com') && <GitHubMark size={13} />}
                    {l.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            )}
            {p.repo.visibility === 'private' && <p className="source">Source code is in a private repository; available on request.</p>}
            {p.repo.visibility === 'local' && <p className="source">Not published on GitHub; code available on request.</p>}
          </header>

          {p.gallery && p.gallery.length > 0 && (
            <section aria-label="Screenshots">
              <h3 className="mono sub-h">{p.kind === 'concept' ? 'Concept document' : p.id === 'historical-dataset' ? 'Sample from the dataset' : p.id === 'tree-recognition' ? 'Training artifacts' : 'Screenshots'} · click to enlarge</h3>
              <Gallery items={p.gallery} layout={p.id === 'historical-dataset' ? 'strip' : p.gallery.length === 1 ? 'grid' : 'lead'} />
              {p.galleryNote && <p className="source">{p.galleryNote}</p>}
            </section>
          )}

          {p.metrics && (
            <div className="stat-grid" style={{ gridTemplateColumns: `repeat(${p.metrics.length}, minmax(0,1fr))` }}>
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <b>{m.value}</b>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          )}

          <section>
            <h3 className="mono sub-h">{p.kind === 'concept' ? 'Planned capabilities' : 'Capabilities'}</h3>
            <ul className="dash-list two">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>

          <DetailVisual visual={p.visual} />

          <section>
            <h3 className="mono sub-h">{p.kind === 'concept' ? 'Proposed stack' : 'Stack'}</h3>
            <div className="chips">
              {p.stack.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
            <p className="source">Sources: {p.source}</p>
          </section>
        </div>
      </div>
    </>
  );
}

export function Projects({ openId }: { openId?: string }) {
  const [filter, setFilter] = useState<'all' | Kind>('all');
  const open = openId ? projects.find((p) => p.id === openId) : undefined;
  const lightbox = useLightbox();

  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.kind === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    projects.forEach((p) => (c[p.kind] = (c[p.kind] ?? 0) + 1));
    return c;
  }, []);

  return (
    <div className="wrap">
      <PageHead
        id="projects"
        title={<>Projects<span className="dot">.</span></>}
        desc="Systems, datasets and models with their real interfaces. Open a project for screenshots, architecture, stack and sources."
      />

      <div className="proj-toolbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
              <sup>{counts[f.key] ?? 0}</sup>
            </button>
          ))}
        </div>
        <p className="mono muted">
          01 Sentinel & 02 Bengali GraphRAG → <Link to="/research" className="text-link">Research</Link>
        </p>
      </div>

      <div className="proj-grid">
        {list.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>

      <section className="other" aria-labelledby="other-title">
        <div className="block-head">
          <h2 className="h3" id="other-title">Other projects<span className="dot">.</span></h2>
          <span className="mono muted">Hackathon builds & earlier full-stack work</span>
        </div>
        <div className="other-grid">
          {otherProjects.map((o) => (
            <article className="card other-card" key={o.title}>
              {o.image ? (
                <button
                  type="button"
                  className="shot other-shot"
                  onClick={() => lightbox([{ src: o.image!, caption: `${o.title} — interface${o.note ? ` (${o.note})` : ''}` }], 0)}
                  aria-label={`Enlarge screenshot of ${o.title}`}
                >
                  <img src={o.image} alt={`${o.title} interface`} loading="lazy" decoding="async" />
                </button>
              ) : (
                <div className="other-shot empty mono muted">No screenshot available</div>
              )}
              <div className="other-body">
                <h3 className="h4">{o.title}</h3>
                <p>{o.description}</p>
                {o.note && o.image && <p className="source" style={{ margin: 0 }}>{o.note}</p>}
                <div className="proj-stack mono">{o.stack.join(' · ')}</div>
                <div className="proj-foot">
                  {o.links.map((l) => (
                    <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {open && createPortal(<Drawer p={open} />, document.body)}
    </div>
  );
}

export const projectById = (id: string) => projects.find((p) => p.id === id);
