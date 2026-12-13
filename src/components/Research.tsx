import { useState, type ReactNode } from 'react';
import { BarChart, Pipeline, Slope } from './Charts';
import { PageHead } from './Sections';
import { Gallery } from './Lightbox';
import { Link } from '../lib/router';

function Compare() {
  const [pos, setPos] = useState(50);
  return (
    <figure style={{ margin: 0 }}>
      <div className="compare" style={{ ['--pos' as string]: `${pos}%` }}>
        <img src="/images/projects/sentinel-image.webp" alt="High-resolution basemap of a labelled area in Salna, Gazipur" loading="lazy" width={1000} height={853} />
        <img className="over" src="/images/projects/sentinel-overlay.webp" alt="The same area with human-drawn land-cover polygons overlaid" loading="lazy" width={1000} height={853} />
        <div className="compare-handle" aria-hidden />
        <div className="compare-labels mono" aria-hidden>
          <span>Imagery</span>
          <span>Human labels</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare raw imagery with human labels"
        />
      </div>
      <figcaption className="source">
        Real labelling sample · Salna, Gazipur District · February 2025 · polygons drawn by hand: tree, grass/crop and other land cover. Drag the handle to compare.
      </figcaption>
    </figure>
  );
}

const STUDIES = [
  { id: 'sentinel', to: '/research', label: 'Sentinel', sub: 'Remote sensing · CV' },
  { id: 'graphrag', to: '/research/graphrag', label: 'Bengali GraphRAG', sub: 'NLP · Retrieval' },
] as const;

export type StudyId = (typeof STUDIES)[number]['id'];
export const isStudy = (s?: string): s is StudyId => !s || STUDIES.some((x) => x.id === s);

function Meta({ rows, stack }: { rows: [string, ReactNode][]; stack: string[] }) {
  return (
    <dl className="meta">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="mono">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
      <div className="wide">
        <dt className="mono">Stack</dt>
        <dd className="chips">
          {stack.map((t) => (
            <span className="chip" key={t}>{t}</span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

function Block({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="block">
      <div className="block-head">
        <h3 className="h4">{title}</h3>
        {note && <span className="mono muted">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function Sentinel() {
  return (
    <article className="study" aria-labelledby="study-title">
      <header className="study-head">
        <div>
          <span className="mono muted">Undergraduate research · Computer vision · Remote sensing</span>
          <h2 className="h2" id="study-title">Sentinel<span className="dot">.</span></h2>
          <p className="study-sub">Satellite-based tree monitoring system for Bangladesh</p>
        </div>
        <Meta
          rows={[
            ['Institution', 'Daffodil International University'],
            ['Supervisor', 'Dr. Arif Mahmud'],
            ['Role', 'Research team member'],
            ['Status', <span className="badge tone-active" key="s"><span className="pulse" /> Ongoing · 2026</span>],
          ]}
          stack={['Python', 'CNN', 'U-Net', 'Google Earth Engine', 'GeoTIFF', 'Sentinel-1/2', 'NDVI', 'EVI', 'NBR']}
        />
      </header>

      <div className="stat-grid">
        <div><b>144,391</b><span>1 km grid cells covering Bangladesh</span></div>
        <div><b>2017–26</b><span>Historical satellite coverage</span></div>
        <div><b>10</b><span>Engineered input bands</span></div>
        <div><b>~1.9M</b><span>SmallUNet parameters</span></div>
        <div><b>354</b><span>Labelled locations (initial set)</span></div>
        <div><b>3,220</b><span>GeoTIFFs in an early snapshot</span></div>
        <div><b>~2.2 GB</b><span>Early snapshot size · 322 locations</span></div>
        <div><b>2</b><span>Verification views: GeoTIFF + screenshot</span></div>
      </div>

      <Block title="Research pipeline" note="From orbit to temporal change">
        <Pipeline
          steps={[
            { title: 'Satellite data', text: 'Sentinel-1 radar + Sentinel-2 optical via Earth Engine, 2017–2026' },
            { title: 'Preprocessing', text: '1 km national grid, composites, GeoTIFF export' },
            { title: 'Feature engineering', text: '10-band stack: RGB, indices and radar' },
            { title: 'Annotation', text: 'Human-labelled masks, verified against GeoTIFF and screenshot' },
            { title: 'Model training', text: 'SmallUNet segmentation baselines' },
            { title: 'Tree segmentation', text: 'Per-pixel tree / land-cover maps' },
            { title: 'Temporal monitoring', text: 'Year-over-year canopy change' },
          ]}
        />
      </Block>

      <div className="split">
        <div className="stack-lg">
          <Block title="10-band input" note="Per 10 m pixel">
            <div className="bands">
              <div className="band-group g3">
                <span className="mono">Sentinel-2 · optical</span>
                <div className="band-cells">
                  <span className="b-red">B4</span>
                  <span className="b-green">B3</span>
                  <span className="b-blue">B2</span>
                </div>
              </div>
              <div className="band-group g3">
                <span className="mono">Spectral indices</span>
                <div className="band-cells">
                  <span>NDVI</span>
                  <span>EVI</span>
                  <span>NBR</span>
                </div>
              </div>
              <div className="band-group g4">
                <span className="mono">Sentinel-1 · radar</span>
                <div className="band-cells">
                  <span className="grid-bg">VV</span>
                  <span className="grid-bg">VH</span>
                  <span className="grid-bg">VV/VH</span>
                  <span className="grid-bg">VV−VH</span>
                </div>
              </div>
            </div>
          </Block>
          <Block title="Labelled dataset split" note="354 locations">
            <div className="split-bar" role="img" aria-label="Train 282, validation 19, test 53">
              <div style={{ flex: 282 }}>Train 282</div>
              <div style={{ flex: 19 }}>19</div>
              <div style={{ flex: 53 }}>Test 53</div>
            </div>
            <div className="legend">
              <span><i />Train · 282</span>
              <span><i className="dim" />Validation · 19</span>
              <span><i className="hatch" />Test · 53</span>
            </div>
          </Block>
          <Block title="Next: knowledge distillation">
            <div className="flow-row" style={{ gap: 8, alignItems: 'center' }}>
              <div className="node-box">Screenshot teacher<small>high-resolution basemap</small></div>
              <span className="mono muted">→ distil →</span>
              <div className="node-box solid">GeoTIFF student<small>10-band Sentinel input</small></div>
            </div>
            <p className="source">Exploratory direction — not yet a result.</p>
          </Block>
        </div>
        <Block title="Labelling sample" note="Real data">
          <Compare />
        </Block>
      </div>

      <Block title="Preliminary segmentation baseline" note={<span className="badge tone-plan">Prototype · not final results</span>}>
        <div className="split">
          <BarChart
            max={1}
            bars={[
              { label: 'Water', value: 0.8235 },
              { label: 'Building', value: 0.8122 },
              { label: 'Tree', value: 0.69 },
              { label: 'Grass / crop', value: 0.5193 },
              { label: 'Sand', value: 0.3791, tone: 'dim' },
            ]}
            format={(v) => v.toFixed(2)}
          />
          <div className="stat-grid cols-2">
            <div><b>0.69</b><span>Tree IoU</span></div>
            <div><b>0.40</b><span>Mean IoU (10 classes)</span></div>
            <div><b>73.9%</b><span>Pixel accuracy</span></div>
            <div><b>10</b><span>Held-out areas</span></div>
          </div>
        </div>
        <p className="source">
          Per-class IoU · small 10-band U-Net (~1.9M params) from the Sentinel Tree Monitor prototype, trained on 50 human-labelled
          areas (Feb 2025) and evaluated on 10 held-out areas. Road, shrub and bare-soil IoU are near 0 due to too few labelled pixels.
          Source: models/segmentation_report.json.
        </p>
      </Block>

      <Block title="Prototype application" note="Sentinel Tree Monitor · local run">
        <Gallery
          layout="pair"
          items={[
            { src: '/images/projects/sentinel-app-home.webp', caption: 'Workflow home — collect, label and monitor; data held in the project' },
            {
              src: '/images/projects/sentinel-app-monitor.webp',
              caption: 'AI Monitor — U-Net output for Bagerhat, Barai Para. This area is in the training set, so the output is an illustration, not an evaluation.',
            },
          ]}
        />
        <p className="source">
          The labelling tool behind this dataset is documented as a project: <Link to="/projects/february-dataset">February 2025 Dataset &amp; Labelling</Link>.
        </p>
      </Block>
    </article>
  );
}

function GraphRAG() {
  return (
    <article className="study" aria-labelledby="study-title">
      <header className="study-head">
        <div>
          <span className="mono muted">NLP research · Information retrieval · LLM</span>
          <h2 className="h2" id="study-title">Bengali GraphRAG<span className="dot">.</span></h2>
          <p className="study-sub">Low-resource knowledge retrieval and question answering</p>
        </div>
        <Meta
          rows={[
            ['Institution', 'Daffodil International University'],
            ['Supervisor', 'Md. Sadekur Rahman'],
            ['Role', 'Undergraduate researcher'],
            ['Status', <span className="badge tone-active" key="s"><span className="pulse" /> Oct 2026 — Present</span>],
          ]}
          stack={['Python', 'GraphRAG', 'RAG', 'Qwen2.5-3B', 'BM25', 'BGE-M3', 'E5', 'Reranking']}
        />
      </header>

      <div className="stat-grid">
        <div><b>52,357</b><span>Bengali passages</span></div>
        <div><b>7</b><span>Source datasets</span></div>
        <div><b>~207K</b><span>Knowledge-graph entities</span></div>
        <div><b>1,268</b><span>Test samples</span></div>
      </div>

      <Block title="Retrieval & generation pipeline" note="Hybrid sparse + dense + graph">
        <Pipeline
          steps={[
            { title: 'Bengali query', text: 'Question in Bengali' },
            { title: 'Sparse retrieval', text: 'BM25 (char 4-gram)' },
            { title: 'Dense retrieval', text: 'BGE-M3 · E5 embeddings' },
            { title: 'Knowledge graph', text: '~207K entities linked to passages' },
            { title: 'Hybrid fusion', text: 'Merge candidate lists' },
            { title: 'Reranking', text: 'Re-order top candidates' },
            { title: 'Generation', text: 'Qwen2.5-3B grounded answer' },
          ]}
        />
      </Block>

      <div className="split">
        <Block title="Recall@10 by retriever" note="Higher is better">
          <BarChart
            max={1}
            bars={[
              { label: 'Hybrid', sub: 'this work', value: 0.943, tone: 'accent' },
              { label: 'BM25', sub: 'char-4', value: 0.917, tone: 'dim' },
              { label: 'BGE-M3', sub: 'dense', value: 0.81, tone: 'hatch' },
              { label: 'E5', sub: 'dense', value: 0.772, tone: 'hatch' },
            ]}
          />
          <p className="source">Recall@10 = share of 1,268 test questions whose gold passage appears in the top 10 results. Source: research results / resume.</p>
        </Block>
        <Block title="Reranking effect on Recall@1" note="Top-1 only">
          <Slope rows={[{ label: 'Recall@1 · before → after reranking', from: 0.582, to: 0.686 }]} />
          <div className="stat-grid cols-2" style={{ marginTop: 20 }}>
            <div><b>+0.104</b><span>Absolute Recall@1 gain</span></div>
            <div><b>32</b><span>Automated tests passing</span></div>
          </div>
          <p className="source">Recall@1 is a different, stricter metric than Recall@10 — the gold passage must be ranked first.</p>
        </Block>
      </div>

      <Block title="Figures from the experiments" note="Click to enlarge">
        <Gallery
          layout="grid"
          items={[
            { src: '/images/research/graphrag-retrieval.webp', caption: 'Retrieval on the test split — Recall@1 / @5 / @10 for each retriever configuration' },
            { src: '/images/research/graphrag-kg.webp', caption: 'Representative knowledge-graph subgraph (grey = co-occurrence, red = extracted relation)' },
            {
              src: '/images/research/graphrag-generation.webp',
              caption: 'Answer generation (contains-gold rate) per method with 95% cluster-bootstrap CIs — far below retrieval scores; ongoing work',
            },
          ]}
        />
      </Block>
    </article>
  );
}

export function Research({ study }: { study?: string }) {
  const current: StudyId = study === 'graphrag' ? 'graphrag' : 'sentinel';
  return (
    <div className="wrap">
      <PageHead
        id="research"
        title={<>Featured research<span className="dot">.</span></>}
        desc="Two undergraduate research projects at Daffodil International University. Ongoing work; every number is reported with its test set."
      />
      <nav className="tabs" aria-label="Research projects">
        {STUDIES.map((s, i) => (
          <Link key={s.id} to={s.to} aria-current={current === s.id ? 'page' : undefined}>
            <span className="mono">0{i + 1}</span>
            <b>{s.label}</b>
            <small>{s.sub}</small>
          </Link>
        ))}
      </nav>
      {current === 'sentinel' ? <Sentinel /> : <GraphRAG />}
    </div>
  );
}
