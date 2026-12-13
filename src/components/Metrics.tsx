import { BarChart, Ring, Slope } from './Charts';
import { PageHead } from './Sections';
import { useInView } from '../hooks/useReveal';
import { Link } from '../lib/router';
import { ArrowRight } from './Icons';

// One row per verified result. Charts for research results live on the Research page;
// this page charts only the evaluations that are not shown anywhere else.
const SCOREBOARD = [
  { area: 'Bengali GraphRAG', metric: 'Hybrid Recall@10', value: '0.943', context: '1,268 test questions', tone: 'active', to: '/research/graphrag' },
  { area: 'Bengali GraphRAG', metric: 'Recall@1 after reranking', value: '0.686', context: 'from 0.582 · same test set', tone: 'active', to: '/research/graphrag' },
  { area: 'Sentinel', metric: 'Tree IoU · mean IoU', value: '0.69 · 0.40', context: '10 held-out areas · prototype', tone: 'plan', to: '/research' },
  { area: 'Sentinel', metric: 'Pixel accuracy', value: '73.9%', context: '10 held-out areas · prototype', tone: 'plan', to: '/research' },
  { area: 'Recovery Guardian', metric: 'Tampered backups detected', value: '20/20', context: 'SHA-256 verification', tone: 'live', to: '#integrity' },
  { area: 'Recovery Guardian', metric: 'Restoration correctness', value: '100%', context: '9/9 benchmark restores', tone: 'live', to: '#integrity' },
  { area: 'Recovery Guardian', metric: 'Mass-delete F1', value: '0.853', context: 'from 0.655 · synthetic windows', tone: 'live', to: '#anomaly' },
  { area: 'Tree Recognition', metric: 'Validation accuracy · macro F1', value: '94.1% · 0.946', context: '118 validation images · 20 classes', tone: 'active', to: '#tree' },
  { area: 'Engineering', metric: 'Automated tests passing', value: '130 + 32', context: 'TransitSense · Bengali GraphRAG', tone: 'active', to: '#tests' },
] as const;

function Ticks({ n, label }: { n: number; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  return (
    <div className="ticks20" ref={ref} role="img" aria-label={label}>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ opacity: inView ? 1 : 0, transitionDelay: `${i * 40}ms` }} />
      ))}
    </div>
  );
}

function Tests() {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  return (
    <div ref={ref} style={{ display: 'grid', gap: 14 }}>
      {[
        { n: 130, label: 'TransitSense' },
        { n: 32, label: 'Bengali GraphRAG' },
      ].map((t) => (
        <div key={t.label}>
          <div className="row-between">
            <span className="mono muted">{t.label}</span>
            <span className="mono">{t.n} passing</span>
          </div>
          <div className="tests-grid" role="img" aria-label={`${t.n} automated tests passing in ${t.label}`}>
            {Array.from({ length: t.n }, (_, i) => (
              <i key={i} style={{ opacity: inView ? 1 : 0, transitionDelay: `${i * 5}ms` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const TREE_F1 = [
  ['Rain tree', 1], ['Royal Poinciana', 1], ['Bamboo', 0.947], ['Jackfruit', 0.947], ['Mango', 0.938], ['Banana tree', 0.923],
  ['Sunflower', 0.909], ['Banyan', 0.889], ['Mahogany', 0.875], ['Neem', 0.833],
] as const;

export function Metrics() {
  return (
    <div className="wrap">
      <PageHead
        id="metrics"
        title={<>Metrics &amp; evidence<span className="dot">.</span></>}
        desc="Every number on this site in one table, with what it measures and the test set behind it. Research charts stay on the Research page; the rest are charted below."
      />

      <div className="card table-card">
        <table className="score-table">
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Metric</th>
              <th scope="col" className="num">Value</th>
              <th scope="col">Measured on</th>
              <th scope="col"><span className="sr-only">Details</span></th>
            </tr>
          </thead>
          <tbody>
            {SCOREBOARD.map((r) => (
              <tr key={r.metric + r.area}>
                <td><span className={`dot-tone tone-${r.tone}`} aria-hidden />{r.area}</td>
                <td>{r.metric}</td>
                <td className="num"><b>{r.value}</b></td>
                <td className="muted">{r.context}</td>
                <td className="go">
                  {r.to.startsWith('#') ? (
                    <a href={r.to} className="text-link" onClick={(e) => { e.preventDefault(); document.getElementById(r.to.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                      Chart <ArrowRight size={12} />
                    </a>
                  ) : (
                    <Link to={r.to} className="text-link">Research <ArrowRight size={12} /></Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="source legend-tones">
          <span><i className="dot-tone tone-live" />Deployed system</span>
          <span><i className="dot-tone tone-active" />Research / working build</span>
          <span><i className="dot-tone tone-plan" />Prototype — not final</span>
        </p>
      </div>

      <div className="metrics-grid">
        <article className="card m-card span-5" id="integrity">
          <header>
            <span className="mono">Recovery Guardian · integrity</span>
            <h2 className="h4">Tampered backups detected</h2>
          </header>
          <div className="big-num">20<small>/20</small></div>
          <Ticks n={20} label="20 of 20 tampered backups detected" />
          <div className="mini-table">
            <span className="mono muted">Restore benchmark · correct restores</span>
            {[['Small', '640 rows', '3/3'], ['Medium', '6,160 rows', '3/3'], ['Large', '60,460 rows', '3/3']].map(([a, b, c]) => (
              <div key={a}>
                <span>{a} <span className="muted">· {b}</span></span>
                <b className="mono">{c}</b>
              </div>
            ))}
          </div>
          <p className="source">20 deliberately tampered backup copies, all classified correctly by SHA-256 verification; 9/9 benchmark restores correct. Source: Recovery-Guardian README.</p>
        </article>

        <article className="card m-card span-7" id="anomaly">
          <header>
            <span className="mono">Recovery Guardian · anomaly detection</span>
            <h2 className="h4">Mass-delete detection, default → tuned thresholds</h2>
          </header>
          <Slope
            rows={[
              { label: 'F1', from: 0.655, to: 0.853 },
              { label: 'Recall', from: 0.6, to: 0.967 },
              { label: 'Precision', from: 0.72, to: 0.763 },
            ]}
          />
          <p className="source">Default thresholds (50 rows, 5%) → tuned (20 rows, 1%), evaluated on labelled synthetic windows. Source: Recovery-Guardian README → Results.</p>
        </article>

        <article className="card m-card span-7" id="tree">
          <header>
            <span className="mono">Tree Recognition · EfficientNetB4</span>
            <h2 className="h4">Per-class F1 · classes with ≥ 5 validation images</h2>
          </header>
          <BarChart max={1} format={(v) => v.toFixed(2)} bars={TREE_F1.map(([label, value]) => ({ label, value, tone: value >= 0.9 ? 'solid' : 'dim' }))} />
          <p className="source">Small classes (2–3 validation images) are omitted because their F1 is not reliable. Source: artifacts/classification_report.txt.</p>
        </article>

        <article className="card m-card span-5">
          <header>
            <span className="mono">Tree Recognition · overall</span>
            <h2 className="h4">Validation accuracy</h2>
          </header>
          <div className="ring-row">
            <Ring value={0.9407} label="94.07% validation accuracy" />
            <div className="muted">
              20 classes<br />118 validation images<br />macro F1 0.946
            </div>
          </div>
          <p className="source">Small validation set — indicative, not a benchmark. Source: training_summary.json.</p>
          <Link to="/projects/tree-recognition" className="text-link">Training curves & confusion matrix <ArrowRight size={12} /></Link>
        </article>

        <article className="card m-card span-12" id="tests">
          <header>
            <span className="mono">Engineering quality</span>
            <h2 className="h4">Automated tests passing</h2>
          </header>
          <Tests />
          <p className="source">Each square is one passing test. Source: resume.</p>
        </article>
      </div>
    </div>
  );
}
