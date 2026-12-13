import { useEffect, useState } from 'react';
import { snapshotRepos, snapshotUser, type GhRepo, type GhUser } from '../data/githubSnapshot';

export type GitHubState = {
  status: 'loading' | 'live' | 'snapshot';
  user: GhUser;
  repos: GhRepo[];
  reason?: string;
  fetchedAt?: number;
};

const USER = 'shahriarreyad';
const CACHE_KEY = `gh-cache-v1:${USER}`;
const TTL = 1000 * 60 * 30; // 30 minutes

// In-memory cache shared across component mounts for this page load.
let memory: GitHubState | null = null;
let inflight: Promise<GitHubState> | null = null;

function readSession(): GitHubState | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubState;
    if (!parsed.fetchedAt || Date.now() - parsed.fetchedAt > TTL) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (res.status === 403 || res.status === 429) {
    const reset = res.headers.get('x-ratelimit-reset');
    const when = reset ? new Date(Number(reset) * 1000).toLocaleTimeString() : 'later';
    throw new Error(`GitHub API rate limit reached (resets ${when})`);
  }
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  return res.json() as Promise<T>;
}

async function load(): Promise<GitHubState> {
  const cached = readSession();
  if (cached) return cached;
  try {
    const [user, repos] = await Promise.all([
      getJSON<GhUser>(`https://api.github.com/users/${USER}`),
      getJSON<GhRepo[]>(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`),
    ]);
    const state: GitHubState = { status: 'live', user, repos, fetchedAt: Date.now() };
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(state));
    } catch {
      /* storage may be unavailable */
    }
    return state;
  } catch (err) {
    return {
      status: 'snapshot',
      user: snapshotUser,
      repos: snapshotRepos,
      reason: err instanceof Error ? err.message : 'GitHub API unavailable',
    };
  }
}

export function useGitHub(enabled: boolean): GitHubState {
  const [state, setState] = useState<GitHubState>(
    memory ?? { status: 'loading', user: snapshotUser, repos: snapshotRepos },
  );

  useEffect(() => {
    if (!enabled || memory) return;
    let alive = true;
    inflight = inflight ?? load();
    inflight.then((s) => {
      memory = s;
      if (alive) setState(s);
    });
    return () => {
      alive = false;
    };
  }, [enabled]);

  return state;
}
