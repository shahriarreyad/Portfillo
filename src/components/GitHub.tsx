import { useMemo } from 'react';
import { featuredRepoNames, SNAPSHOT_DATE } from '../data/githubSnapshot';
import { useGitHub } from '../hooks/useGitHub';
import { profile } from '../data/profile';
import { ArrowUpRight, GitHubMark, Star } from './Icons';
import { PageHead } from './Sections';

// GitHub's own linguist colours, so the bar reads the same as on github.com.
const LANG_COLORS: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'Jupyter Notebook': '#DA5B0B',
  Shell: '#89e051',
  'C++': '#f34b7d',
  C: '#555555',
  PHP: '#4F5D95',
};
const langColor = (l: string) => LANG_COLORS[l] ?? '#71717a';

function ago(iso: string) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000;
  if (d < 1) return 'today';
  if (d < 2) return 'yesterday';
  if (d < 30) return `${Math.floor(d)} days ago`;
  if (d < 365) return `${Math.floor(d / 30)} mo ago`;
  return `${Math.floor(d / 365)} yr ago`;
}

export function GitHub() {
  const gh = useGitHub(true);

  const own = useMemo(() => gh.repos.filter((r) => !r.fork), [gh.repos]);
  const stars = useMemo(() => own.reduce((s, r) => s + r.stargazers_count, 0), [own]);

  const langs = useMemo(() => {
    const m = new Map<string, number>();
    own.forEach((r) => r.language && m.set(r.language, (m.get(r.language) ?? 0) + 1));
    const total = [...m.values()].reduce((a, b) => a + b, 0);
    return { total, list: [...m.entries()].sort((a, b) => b[1] - a[1]) };
  }, [own]);

  const featured = useMemo(
    () => featuredRepoNames.map((n) => gh.repos.find((r) => r.name === n)).filter(Boolean) as typeof gh.repos,
    [gh.repos],
  );
  const recent = useMemo(
    () => [...own].sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 6),
    [own],
  );

  const loading = gh.status === 'loading';

  return (
    <div className="wrap">
        <PageHead
          id="github"
          title={<>GitHub activity<span className="dot">.</span></>}
          desc="Pulled live from the public GitHub REST API in your browser and cached for the session. Private repositories are not counted."
        />

        <div className="gh-status mono" style={{ marginBottom: 16 }} role="status">
          {loading && <span>Loading live data…</span>}
          {gh.status === 'live' && (
            <>
              <span className="badge tone-live"><span className="pulse" /> Live</span>
              <span>Fetched from api.github.com</span>
            </>
          )}
          {gh.status === 'snapshot' && (
            <>
              <span className="badge tone-plan">Snapshot · {SNAPSHOT_DATE}</span>
              <span>Live data unavailable ({gh.reason}). Showing the last captured public data.</span>
            </>
          )}
        </div>

        <div className="gh-top">
          <div className="card gh-profile" aria-busy={loading}>
            <div className="gh-id">
              <img src={gh.user.avatar_url} alt="GitHub avatar of shahriarreyad" width={44} height={44} loading="lazy" className="gh-avatar" />
              <div>
                <b className="gh-handle">@{profile.githubUser}</b>
                <div className="mono muted">since {new Date(gh.user.created_at).getFullYear()}</div>
              </div>
            </div>
            <div className="gh-stats">
              <div><b>{gh.user.public_repos}</b><span className="mono muted">Public repos</span></div>
              <div><b>{stars}</b><span className="mono muted">Stars</span></div>
              <div><b>{gh.user.followers}</b><span className="mono muted">Followers</span></div>
            </div>
            <a className="btn btn-solid" href={profile.github} target="_blank" rel="noreferrer" style={{ alignSelf: 'flex-start' }}>
              <GitHubMark size={14} /> View profile <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="card gh-langs">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <h2 className="h4">Primary languages</h2>
              <span className="mono muted">by repository count</span>
            </div>
            <div className="lang-bar" role="img" aria-label={langs.list.map(([l, n]) => `${l} ${n}`).join(', ')}>
              {langs.list.map(([l, n]) => (
                <span key={l} style={{ flex: n, background: langColor(l) }} />
              ))}
            </div>
            <div className="lang-list">
              {langs.list.map(([l, n]) => (
                <div key={l}>
                  <span><i style={{ background: langColor(l) }} />{l}</span>
                  <span className="mono">{n} · {Math.round((n / langs.total) * 100)}%</span>
                </div>
              ))}
            </div>
            <p className="source" style={{ margin: 0 }}>
              GitHub’s primary language per public, non-fork repository; repositories without a detected language are excluded.
            </p>
          </div>
        </div>

        <h2 className="h4 sub-title">Featured repositories</h2>
        <div className="repo-grid">
          {featured.map((r) => (
            <a key={r.name} className="card repo" href={r.html_url} target="_blank" rel="noreferrer">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span className="mono muted">Repository</span>
                <ArrowUpRight />
              </div>
              <h4>{r.name}</h4>
              <p>{r.description ?? 'No description on GitHub.'}</p>
              <div className="repo-meta">
                {r.language && <span><i className="lang-dot" style={{ background: langColor(r.language) }} />{r.language}</span>}
                <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><Star /> {r.stargazers_count}</span>
                <span>pushed {ago(r.pushed_at)}</span>
              </div>
            </a>
          ))}
        </div>

        <h2 className="h4 sub-title">Recently updated</h2>
        <div className="card activity">
          <div className="activity-row" style={{ borderBottom: '1px solid var(--line)' }}>
            <span className="mono muted when">Last push</span>
            <span className="mono muted">Recently updated repositories</span>
            <span className="mono muted">Lang</span>
          </div>
          {recent.map((r) => (
            <div className="activity-row" key={r.name}>
              <span className="mono muted when">{new Date(r.pushed_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              <a href={r.html_url} target="_blank" rel="noreferrer">{r.name}</a>
              <span className="mono muted">{r.language ?? '—'}</span>
            </div>
          ))}
        </div>
    </div>
  );
}
