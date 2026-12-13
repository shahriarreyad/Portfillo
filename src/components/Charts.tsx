import { useInView } from '../hooks/useReveal';

export type Bar = { label: string; sub?: string; value: number; display?: string; tone?: 'solid' | 'hatch' | 'dim' | 'accent' };

/** Horizontal bar chart. Values are drawn against a fixed [0, max] scale. */
export function BarChart({ bars, max = 1, ticks = 5, format }: { bars: Bar[]; max?: number; ticks?: number; format?: (v: number) => string }) {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  const fmt = format ?? ((v: number) => v.toFixed(3));
  return (
    <div className="chart" ref={ref} role="img" aria-label={bars.map((b) => `${b.label}: ${b.display ?? fmt(b.value)}`).join('; ')}>
      {bars.map((b) => (
        <div className="bar-row" key={b.label}>
          <div className="lbl">
            {b.label}
            {b.sub && <small>{b.sub}</small>}
          </div>
          <div className="bar-track">
            <div
              className={`bar-fill ${b.tone && b.tone !== 'solid' ? b.tone : ''}`}
              style={{ width: inView ? `${(b.value / max) * 100}%` : 0 }}
            />
          </div>
          <div className="val">{b.display ?? fmt(b.value)}</div>
        </div>
      ))}
      <div className="axis" aria-hidden>
        <span />
        <div className="axis-ticks">
          {Array.from({ length: ticks + 1 }, (_, i) => (
            <span key={i}>{fmt((max / ticks) * i).replace(/0+$/, '').replace(/\.$/, '') || '0'}</span>
          ))}
        </div>
        <span />
      </div>
    </div>
  );
}

/** Before → after comparison on a shared 0..max scale. */
export function Slope({ rows, max = 1 }: { rows: { label: string; from: number; to: number }[]; max?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  return (
    <div className="slope" ref={ref}>
      {rows.map((r) => {
        const a = (r.from / max) * 100;
        const b = (r.to / max) * 100;
        return (
          <div key={r.label}>
            <div className="mono muted" style={{ marginBottom: 8 }}>{r.label}</div>
            <div className="slope-row" role="img" aria-label={`${r.label}: from ${r.from} to ${r.to}`}>
              <span className="v-from">{r.from.toFixed(3)}</span>
              <div className="slope-line">
                <span className="seg" style={{ left: `${Math.min(a, b)}%`, right: `${100 - (inView ? Math.max(a, b) : Math.min(a, b))}%` }} />
                <span className="p a" style={{ left: `${a}%` }} />
                <span className="p b" style={{ left: `${inView ? b : a}%` }} />
              </div>
              <span>{r.to.toFixed(3)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Ring gauge for a ratio (0..1). */
export function Ring({ value, label }: { value: number; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} style={{ display: 'grid', placeItems: 'center', position: 'relative', width: 120, height: 120 }} role="img" aria-label={label}>
      <svg className="ring" viewBox="0 0 120 120">
        <circle className="bg" cx="60" cy="60" r={r} />
        <circle
          className="fg"
          cx="60"
          cy="60"
          r={r}
          strokeDasharray={c}
          strokeDashoffset={inView ? c * (1 - value) : c}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <span style={{ position: 'absolute', fontFamily: 'var(--mono)', fontSize: 15 }}>{Math.round(value * 100)}%</span>
    </div>
  );
}

export function Pipeline({ steps }: { steps: { title: string; text?: string }[] }) {
  return (
    <div className="pipeline" role="list">
      {steps.map((s, i) => (
        <div key={s.title} style={{ display: 'contents' }}>
          <div className="pipe-step" role="listitem">
            <span className="mono n">{String(i + 1).padStart(2, '0')}</span>
            <b>{s.title}</b>
            {s.text && <p>{s.text}</p>}
          </div>
          {i < steps.length - 1 && <span className="pipe-arrow" aria-hidden />}
        </div>
      ))}
    </div>
  );
}
