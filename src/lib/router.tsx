// Minimal path router on the History API: direct URLs, back/forward, no dependency.
import { useSyncExternalStore, type AnchorHTMLAttributes } from 'react';

const listeners = new Set<() => void>();

export function normalize(p: string) {
  const s = p.replace(/\/+$/, '');
  return s === '' ? '/' : s;
}

function getPath() {
  return normalize(window.location.pathname);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('popstate', cb);
  };
}

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  const from = getPath();
  if (normalize(to) === from) return;
  const state = { from };
  if (opts.replace) history.replaceState(state, '', to);
  else history.pushState(state, '', to);
  listeners.forEach((l) => l());
}

/** The previous in-app path, if the current entry was reached through navigate(). */
export function previousPath(): string | undefined {
  const s = history.state as { from?: string } | null;
  return s?.from;
}

export function usePath() {
  return useSyncExternalStore(subscribe, getPath, () => '/');
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** In-app link: plain <a href> (works without JS, opens in new tab) with client-side navigation on a normal click. */
export function Link({ to, onClick, ...rest }: LinkProps) {
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
    />
  );
}
