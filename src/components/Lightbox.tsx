import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Close, Expand } from './Icons';

export type Shot = { src: string; caption: string; alt?: string };

type Open = (items: Shot[], index: number) => void;
const Ctx = createContext<Open>(() => {});

export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ items: Shot[]; i: number } | null>(null);
  const open = useCallback<Open>((items, i) => setState({ items, i }), []);
  const close = useCallback(() => setState(null), []);
  return (
    <Ctx.Provider value={open}>
      {children}
      {state && (
        <Viewer
          items={state.items}
          index={state.i}
          onClose={close}
          onIndex={(i) => setState((s) => (s ? { ...s, i } : s))}
        />
      )}
    </Ctx.Provider>
  );
}

function Viewer({ items, index, onClose, onIndex }: { items: Shot[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const go = useCallback((d: number) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prev?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    // Capture phase so an open project drawer underneath doesn't also react.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && n > 1) go(1);
      else if (e.key === 'ArrowLeft' && n > 1) go(-1);
      else if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else return;
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [go, n, onClose]);

  const cur = items[index];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Image viewer: ${cur.caption}`} ref={ref} onClick={onClose}>
      <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
        <span className="mono">{n > 1 ? `${index + 1} / ${n}` : 'Image'}</span>
        <button className="icon-btn" ref={closeRef} onClick={onClose} aria-label="Close image viewer">
          <Close />
        </button>
      </div>
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <img src={cur.src} alt={cur.alt ?? cur.caption} />
        <figcaption>{cur.caption}</figcaption>
      </figure>
      {n > 1 && (
        <>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous image">‹</button>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next image">›</button>
        </>
      )}
    </div>
  );
}

/** Grid of clickable screenshots. `lead` makes the first image span the full width. */
export function Gallery({ items, layout = 'grid', className = '' }: { items: Shot[]; layout?: 'grid' | 'lead' | 'strip' | 'pair'; className?: string }) {
  const open = useLightbox();
  return (
    <div className={`gallery g-${layout} ${className}`}>
      {items.map((g, i) => (
        <figure key={g.src}>
          <button type="button" className="shot" onClick={() => open(items, i)} aria-label={`Enlarge image: ${g.caption}`}>
            <img src={g.src} alt={g.alt ?? g.caption} loading="lazy" decoding="async" />
            <span className="zoom" aria-hidden>
              <Expand size={14} />
            </span>
          </button>
          <figcaption>{g.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
