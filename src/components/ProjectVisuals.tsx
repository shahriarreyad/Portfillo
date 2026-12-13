import type { Visual } from '../data/projects';
import { Link } from '../lib/router';
import { useInView } from '../hooks/useReveal';

/* -------------------------------------------------- Detail visuals */

function RecoveryVisual() {
  const steps = ['Snapshot', 'Monitor', 'Alert', 'Preview', 'Restore', 'Verify'];
  const notes = ['Compressed JSON + SHA-256', 'Triggers track every change', 'Mass-delete & tamper alerts', 'Diff per table, before acting', 'One transaction, safety backup first', 'SHA-256 integrity verification'];
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div>
        <h4 className="mono">Backup lifecycle</h4>
        <div className="cycle">
          {steps.map((s, i) => (
            <div className={`node-box ${i === 5 ? 'solid' : ''}`} key={s}>
              <span className="mono n">{String(i + 1).padStart(2, '0')}</span>
              {s}
              <small>{notes[i]}</small>
            </div>
          ))}
          <div className="cycle-return"><span className="mono">next snapshot</span></div>
        </div>
      </div>
      <p className="source">
        Detection and restore results (20/20 tampered backups, 9/9 restores, mass-delete F1) are on the <Link to="/metrics">Metrics</Link> page.
      </p>
    </div>
  );
}

function TransitVisual() {
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div>
        <h4 className="mono">System architecture</h4>
        <div className="flow">
          <div className="flow-row" style={{ gap: 8 }}>
            <div className="node-box" style={{ flex: 1 }}>Android app<small>rider · consent-gated GPS</small></div>
            <div className="node-box" style={{ flex: 1 }}>Web app<small>iOS-compatible · live map</small></div>
            <div className="node-box" style={{ flex: 1 }}>Admin dashboard<small>Next.js · routes, stops, schedules</small></div>
          </div>
          <div className="mono muted" style={{ textAlign: 'center' }}>↓ anonymous observations · REST ↓</div>
          <div className="node-box solid" style={{ textAlign: 'center' }}>FastAPI backend<small>ingestion · trip detection · ETA</small></div>
          <div className="flow-row" style={{ gap: 8 }}>
            <div className="node-box dashed" style={{ flex: 1 }}>Inference engine<small>route / time / speed / heading rules</small></div>
            <div className="node-box dashed" style={{ flex: 1 }}>OSRM<small>road-following route lines</small></div>
            <div className="node-box dashed" style={{ flex: 1 }}>MapLibre + OpenFreeMap<small>map rendering</small></div>
          </div>
        </div>
      </div>
      <div>
        <h4 className="mono">Route coverage</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(13, 1fr)', gap: 4 }} role="img" aria-label="13 university bus routes, 2 in the documented automatic-tracking pilot">
          {Array.from({ length: 13 }, (_, i) => (
            <div key={i} style={{ height: 56, borderRadius: 3, border: '1px solid var(--line-2)', background: i < 2 ? 'var(--white)' : 'transparent', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4 }}>
              <span className="mono" style={{ fontSize: 9, color: i < 2 ? 'var(--bg)' : 'var(--dim)' }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
        <div className="legend" style={{ marginTop: 12 }}>
          <span><i />Pilot routes with automatic tracking (Uttara → DSC, Tongi → DSC)</span>
          <span><i style={{ background: 'transparent', border: '1px solid var(--line-2)' }} />Other routes</span>
        </div>
        <p className="source">13 routes per resume; two-route pilot per project README. Highlighted squares are illustrative order, not route IDs.</p>
      </div>
    </div>
  );
}

function DatasetVisual() {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  const years = Array.from({ length: 11 }, (_, i) => 2016 + i);
  return (
    <div style={{ display: 'grid', gap: 24 }} ref={ref}>
      <div>
        <h4 className="mono">Temporal coverage · 2016 — 2026</h4>
        <div className="coverage" role="img" aria-label="Coverage for each year from 2016 to 2026">
          {years.map((y) => (
            <div className="yr" key={y}>
              <i />
              <span>{y}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mono">Scale — each dot ≈ 20 unique locations (~2,000 total)</h4>
        <div className="dots" role="img" aria-label="Approximately 2,000 unique locations">
          {Array.from({ length: 100 }, (_, i) => (
            <i key={i} style={{ opacity: inView ? 1 : 0, transition: `opacity .4s ${i * 8}ms` }} />
          ))}
        </div>
        <p className="source">~2,000 locations × multiple years ≈ ~20,000 temporal observations. Source: resume.</p>
      </div>
      <div>
        <h4 className="mono">Land-cover layers</h4>
        <div className="layers">
          {['Tree', 'Water', 'Land', 'Road', 'Other'].map((l) => <span className="chip" key={l}>{l}</span>)}
        </div>
        <p className="source">Labelled layers enable multi-year area (m²) and percentage comparison per location.</p>
      </div>
    </div>
  );
}

function ClusterVisual() {
  const { ref, inView } = useInView<HTMLDivElement>('0px');
  return (
    <div style={{ display: 'grid', gap: 20 }} ref={ref}>
      <div>
        <h4 className="mono">Cluster architecture</h4>
        <div className="cluster">
          <div className="node-box solid cluster-master">Master scheduler<small>node registry · approval · job queue</small></div>
          <div className="cluster-links" aria-hidden />
          <div className="cluster-nodes">
            {Array.from({ length: 6 }, (_, i) => (
              <div className="cnode" key={i}>
                <b>PC {String(i + 1).padStart(2, '0')}</b>
                <span className="mono muted" style={{ fontSize: 10 }}>worker agent</span>
                <div className="gpu">GPU ×1</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="cluster-total">
        <div><span className="mono muted">PCs</span><b>6</b></div>
        <div><span className="mono muted">GPUs</span><b>6</b></div>
        <div><span className="mono muted">CPU cores</span><b>108</b></div>
      </div>
      <div>
        <h4 className="mono">Pooled CPU cores · 108</h4>
        <div className="core-bank" role="img" aria-label="108 CPU cores">
          {inView && Array.from({ length: 108 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 6}ms` }} />)}
        </div>
        <p className="source">Totals from the resume / project documentation. Cores are pooled logically by the scheduler, not merged into one machine. No live telemetry is shown here.</p>
      </div>
    </div>
  );
}

function OpenGridVisual() {
  const phases = ['Node connectivity & hardware detection', 'Remote job execution', 'Resource scheduling & management', 'Centralized web dashboard', 'Distributed AI/ML computing', 'Remote desktop & cloud gaming'];
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div>
        <h4 className="mono">Proposed architecture</h4>
        <div className="flow">
          <div className="node-box dashed" style={{ textAlign: 'center' }}>User dashboard<small>Next.js · submit jobs · remote access</small></div>
          <div className="mono muted" style={{ textAlign: 'center' }}>↓ HTTPS / REST ↓</div>
          <div className="flow-row" style={{ gap: 8 }}>
            {[['API server', 'FastAPI'], ['Job scheduler', 'Slurm'], ['Database', 'PostgreSQL'], ['Monitoring', 'Prometheus']].map(([a, b]) => (
              <div className="node-box dashed" style={{ flex: '1 1 140px' }} key={a}>{a}<small>{b}</small></div>
            ))}
          </div>
          <div className="mono muted" style={{ textAlign: 'center' }}>↓ gRPC / TCP ↓</div>
          <div className="flow-row" style={{ gap: 8 }}>
            {['Worker node 1', 'Worker node 2', 'Worker node N'].map((w) => (
              <div className="node-box dashed" style={{ flex: 1 }} key={w}>{w}<small>CPU · GPU · RAM · storage</small></div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <h4 className="mono">Roadmap — all phases planned</h4>
        <div className="roadmap">
          {phases.map((p, i) => (
            <div className="node-box" key={p}>
              <span className="mono muted">Phase {i + 1}</span>
              <div style={{ marginTop: 6 }}>{p}</div>
              <small>Not started</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NewsLensVisual() {
  const stages = ['Fetch', 'Parse', 'Clean', 'Language detect', 'Dedupe', 'Entities', 'Claims', 'Story clustering', 'Verification'];
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div>
        <h4 className="mono">Ingestion pipeline</h4>
        <div className="mini-flow" style={{ justifyContent: 'flex-start', maxWidth: '100%' }}>
          {stages.map((s, i) => (
            <span key={s} style={{ display: 'contents' }}>
              <span>{s}</span>
              {i < stages.length - 1 && <em>→</em>}
            </span>
          ))}
        </div>
      </div>
      <p className="source" style={{ margin: 0 }}>Unverified sources are never auto-trusted; nothing is scraped behind paywalls or robots rules. Source: NewsLens README.</p>
      <div className="node-box">
        Verification output
        <small>status + confidence + rationale + evidence — never a bare verdict</small>
      </div>
    </div>
  );
}

function AdminVisual() {
  return (
    <div>
      <h4 className="mono">RAG flow</h4>
      <div className="flow">
        <div className="flow-row" style={{ gap: 8 }}>
          <div className="node-box dashed" style={{ flex: 1 }}>Public DIU pages<small>safe scraping scripts</small></div>
          <div className="node-box dashed" style={{ flex: 1 }}>Uploaded PDFs<small>extract · clean · chunk</small></div>
        </div>
        <div className="mono muted" style={{ textAlign: 'center' }}>↓ all-MiniLM-L6-v2 embeddings ↓</div>
        <div className="node-box" style={{ textAlign: 'center' }}>ChromaDB vector index</div>
        <div className="mono muted" style={{ textAlign: 'center' }}>↓ top-k chunks injected into a DIU-specific prompt ↓</div>
        <div className="node-box solid" style={{ textAlign: 'center' }}>LLM (Grok / xAI) → answer + source list</div>
      </div>
    </div>
  );
}

function CommentsVisual() {
  return (
    <div>
      <h4 className="mono">Processing flow</h4>
      <div className="flow">
        <div className="flow-row" style={{ gap: 8 }}>
          {['Comment extraction', 'Dataset collection', 'Cleaning', 'Structuring'].map((s) => (
            <div className="node-box" style={{ flex: '1 1 140px' }} key={s}>{s}</div>
          ))}
        </div>
        <div className="mono muted" style={{ textAlign: 'center' }}>↓ FastAPI NLP service ↓</div>
        <div className="flow-row" style={{ gap: 8 }}>
          {['Sentiment', 'Risk', 'Urgency', 'Complaint category', 'Trends', 'Entities'].map((s) => (
            <div className="node-box dashed" style={{ flex: '1 1 110px', textAlign: 'center' }} key={s}>{s}</div>
          ))}
        </div>
        <div className="mono muted" style={{ textAlign: 'center' }}>↓ structured data ↓</div>
        <div className="node-box solid" style={{ textAlign: 'center' }}>Downstream emotion analysis &amp; React dashboard</div>
      </div>
    </div>
  );
}

function FebruaryVisual() {
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div>
        <h4 className="mono">One area in → two aligned training sets out</h4>
        <div className="flow">
          <div className="node-box" style={{ textAlign: 'center' }}>Draw &amp; name an area on the map</div>
          <div className="flow-row" style={{ gap: 8 }}>
            <div className="node-box" style={{ flex: 1 }}>10-band GeoTIFF<small>Sentinel-1/2 · Feb 1–28, 2025</small></div>
            <div className="node-box" style={{ flex: 1 }}>Validated screenshot<small>Esri World Imagery · ≤ 4096 px · no placeholder tiles</small></div>
          </div>
          <div className="mono muted" style={{ textAlign: 'center' }}>↓ hand-drawn polygons → GeoJSON (EPSG:4326) ↓</div>
          <div className="flow-row" style={{ gap: 8 }}>
            <div className="node-box solid" style={{ flex: 1 }}>GeoTIFF masks<small>same CRS, transform, size</small></div>
            <div className="node-box solid" style={{ flex: 1 }}>Screenshot masks<small>same pixel grid</small></div>
          </div>
        </div>
      </div>
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>
        <div><b>certain</b><span>what was drawn — lower bound</span></div>
        <div><b>estimated</b><span>+ border pixels that match the surface</span></div>
        <div><b>maximum</b><span>+ the whole uncertain border strip</span></div>
      </div>
    </div>
  );
}

function TreeVisual() {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="flow-row" style={{ gap: 8 }}>
        <div className="node-box" style={{ flex: 1 }}>Image upload<small>browser UI</small></div>
        <div className="node-box solid" style={{ flex: 1 }}>EfficientNetB4<small>transfer learning · Keras</small></div>
        <div className="node-box" style={{ flex: 1 }}>Top-k + confidence<small>Flask REST API</small></div>
        <div className="node-box dashed" style={{ flex: 1 }}>Tree chatbot<small>knowledge base</small></div>
      </div>
      <p className="source" style={{ margin: 0 }}>Per-class F1 and validation accuracy are on the <Link to="/metrics">Metrics</Link> page.</p>
    </div>
  );
}

export function DetailVisual({ visual }: { visual?: Visual }) {
  switch (visual) {
    case 'recovery': return <RecoveryVisual />;
    case 'transit': return <TransitVisual />;
    case 'dataset': return <DatasetVisual />;
    case 'cluster': return <ClusterVisual />;
    case 'opengrid': return <OpenGridVisual />;
    case 'newslens': return <NewsLensVisual />;
    case 'admin': return <AdminVisual />;
    case 'comments': return <CommentsVisual />;
    case 'february': return <FebruaryVisual />;
    case 'tree': return <TreeVisual />;
    default: return null;
  }
}
