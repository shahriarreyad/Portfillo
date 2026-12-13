// Project portfolio. Every claim below is sourced from the resume, a project README,
// a model/evaluation artifact, or a concept document. The `source` field records which.

export type RepoVisibility = 'public' | 'private' | 'local' | 'none';
export type Kind = 'research' | 'system' | 'data' | 'concept';

export type Visual =
  | 'recovery'
  | 'transit'
  | 'dataset'
  | 'cluster'
  | 'opengrid'
  | 'newslens'
  | 'admin'
  | 'comments'
  | 'february'
  | 'tree';

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  kind: Kind;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  repo: { visibility: RepoVisibility; url?: string };
  /** Status colour: live = deployed & reachable, active = working build / pilot, data = dataset, plan = not built. */
  tone: 'live' | 'active' | 'data' | 'plan';
  gallery?: { src: string; caption: string }[];
  /** Context shown under the gallery: what the images are and are not. */
  galleryNote?: string;
  visual?: Visual;
  source: string;
};

export const projects: Project[] = [
  {
    id: 'recovery-guardian',
    tone: 'live',
    index: '03',
    title: 'Oracle AI Recovery Guardian',
    subtitle: 'Database backup integrity & recovery system',
    category: 'Database Systems · Integrity · Anomaly Detection',
    kind: 'system',
    status: 'Live demo (sample data)',
    summary:
      'A web-based backup and recovery manager for an Oracle university database. It takes read-consistent snapshot backups with SHA-256 integrity checks, tracks changes with triggers, detects mass deletions and other anomalies, previews exactly what a restore will change, and restores a verified snapshot in one transaction. Built as a DBMS course project at DIU in a team of two.',
    highlights: [
      'Snapshot creation with compressed JSON backups and SHA-256 verification',
      'Backup monitoring, tamper detection and alerting',
      'Recovery preview: re-insert / delete / revert counts per table before restoring',
      'One-transaction restore with an automatic safety backup first',
      'AI recovery assistant that answers from read-only metadata',
      'Honest scope: application-level snapshot recovery, not Oracle RMAN point-in-time recovery',
    ],
    stack: ['Python', 'Flask', 'Oracle Database 26ai', 'SHA-256', 'Compressed JSON'],
    metrics: [
      { value: '20/20', label: 'Tampered backups detected' },
      { value: '100%', label: 'Restoration correctness' },
      { value: '0.853', label: 'Mass-delete F1 (from 0.655)' },
    ],
    links: [
      { label: 'Live demo', href: 'https://recovery-guardian.onrender.com' },
      { label: 'Repository', href: 'https://github.com/shahriarreyad/Recovery-Guardian' },
    ],
    repo: { visibility: 'public', url: 'https://github.com/shahriarreyad/Recovery-Guardian' },
    gallery: [
      { src: '/images/projects/rg-dashboard.webp', caption: 'Database dashboard — status, backups, alerts' },
      { src: '/images/projects/rg-preview.webp', caption: 'Recovery preview before restore' },
      { src: '/images/projects/rg-anomalies.webp', caption: 'Anomaly detection' },
      { src: '/images/projects/rg-backups.webp', caption: 'Backup management' },
    ],
    visual: 'recovery',
    source: 'Resume · Recovery-Guardian README (results table) · report figures',
  },
  {
    id: 'transitsense',
    tone: 'active',
    index: '04',
    title: 'TransitSense',
    subtitle: 'DIU transportation tracking system',
    category: 'Full-stack · Geospatial · Real-time',
    kind: 'system',
    status: 'Pilot stage',
    summary:
      'A privacy-preserving, crowdsourced transit tracking platform for Daffodil International University buses. Riders’ phones contribute anonymous GPS observations; the backend infers which bus a rider is on and estimates live position and ETA.',
    highlights: [
      'Full-stack tracking platform for 13 university bus routes',
      'Anonymous, consent-gated, rider-contributed GPS tracking',
      'Admin dashboard with route, stop and schedule editing (Next.js + MapLibre)',
      'Android app and iOS-compatible web app',
      'Road-following route lines via OSRM; OpenFreeMap tiles',
      'Rule-based vehicle-association engine (route / time / speed / heading compatibility)',
      'Current documented pilot: schedule-aware automatic tracking on two routes (Uttara → DSC, Tongi → DSC)',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'MapLibre', 'OpenFreeMap', 'OSRM', 'GPS'],
    metrics: [
      { value: '13', label: 'University bus routes' },
      { value: '130', label: 'Automated tests passing' },
      { value: '3', label: 'Clients: admin · Android · web' },
    ],
    repo: { visibility: 'private' },
    gallery: [{ src: '/images/projects/transit-editor.webp', caption: 'Admin route editor — R2 Uttara and R3 Tongi corridors' }],
    galleryNote: 'Private repository — one admin screenshot is available.',
    visual: 'transit',
    source: 'Resume · TransitSense README · admin screenshot',
  },
  {
    id: 'historical-dataset',
    tone: 'data',
    index: '05',
    title: 'Historical Satellite Dataset',
    subtitle: 'Collection & labelling across a decade',
    category: 'Geospatial Data Engineering · Computer Vision',
    kind: 'data',
    status: 'Dataset',
    summary:
      'A temporal land-cover dataset built for multi-year comparison: historical observations collected and labelled across Bangladesh with tree, water, land/road and other layers, so area and percentage change can be compared year over year.',
    highlights: [
      'Approximately 20,000 temporal observations',
      'Approximately 2,000 unique locations',
      'Historical coverage from 2016 to 2026',
      'Tree, water, land, road and other land-cover layers',
      'Multi-year area and percentage comparison',
    ],
    stack: ['Google Earth Engine', 'Sentinel-1/2', 'GeoTIFF', 'Python', 'Annotation'],
    metrics: [
      { value: '~20,000', label: 'Temporal observations' },
      { value: '~2,000', label: 'Unique locations' },
      { value: '11 yrs', label: '2016 — 2026' },
    ],
    repo: { visibility: 'none' },
    gallery: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => ({
      src: `/images/research/sonadia-${y}.webp`,
      caption: `${y} · Sonadia mangrove area, January composite`,
    })),
    galleryNote:
      'One location from the historical collection (Sonadia mangrove area, Cox’s Bazar), rendered from its yearly GeoTIFFs as Sentinel-2 true colour (B4/B3/B2) January composites with one shared stretch. 2017 is omitted because that composite is empty.',
    visual: 'dataset',
    source: 'Resume',
  },
  {
    id: 'clusterone',
    tone: 'active',
    index: '06',
    title: 'ClusterOne',
    subtitle: 'GPU cluster management platform',
    category: 'Distributed Systems · Infrastructure',
    kind: 'system',
    status: 'Lab deployment',
    summary:
      'A GPU cluster console that pools lab PCs into one compute resource: nodes register with a master scheduler, report CPU / RAM / GPU, and run submitted jobs. The console includes a cluster map, node grid, job submission, workspaces and an LLM playground.',
    highlights: [
      'Master scheduler with node registration and admin approval',
      'Live cluster map of nodes, CPU / RAM / GPU / network load',
      'Job submission, workspaces, files and environments',
      'LLM playground with per-PC GPU selection',
      'Heartbeat, offline detection and automatic job requeue (MVP v1)',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'NVIDIA NVML'],
    metrics: [
      { value: '6', label: 'PCs' },
      { value: '6', label: 'GPUs' },
      { value: '108', label: 'CPU cores' },
    ],
    links: [{ label: 'Audit & presentation repo', href: 'https://github.com/shahriarreyad/ClusterOne-Presentation' }],
    repo: { visibility: 'public', url: 'https://github.com/shahriarreyad/ClusterOne-Presentation' },
    gallery: [
      { src: '/images/projects/c1-overview.webp', caption: 'Cluster overview console' },
      { src: '/images/projects/c1-map.webp', caption: 'Cluster map with node tooltip' },
      { src: '/images/projects/c1-nodes.webp', caption: 'Nodes grid' },
      { src: '/images/projects/c1-llm.webp', caption: 'LLM playground — PC selection' },
    ],
    visual: 'cluster',
    source: 'Resume (hardware totals) · GPU Cluster V1 README · ClusterOne-Presentation screenshots',
  },
  {
    id: 'opengrid',
    tone: 'plan',
    index: '07',
    title: 'OpenGrid',
    subtitle: 'Distributed computing & personal cloud infrastructure',
    category: 'Distributed Systems · Concept',
    kind: 'concept',
    status: 'Concept / planning',
    summary:
      'A proposed platform that links several computers over a network and pools their spare CPU, GPU, RAM and storage into one centrally managed environment. Users submit a job, open a remote desktop or launch an app from one dashboard, and OpenGrid decides where it runs. All features below are planned — none is presented as implemented.',
    highlights: [
      'Planned: distributed CPU & GPU computing across nodes',
      'Planned: remote AI/ML model training on GPU nodes',
      'Planned: centralized monitoring and intelligent workload scheduling',
      'Planned: remote desktop, app execution and GPU streaming',
      'Planned: shared storage and file management',
      'Six-phase roadmap — all phases not started',
    ],
    stack: ['FastAPI', 'Next.js', 'gRPC', 'Slurm', 'PyTorch', 'PostgreSQL', 'Prometheus', 'Docker / Apptainer'],
    repo: { visibility: 'none' },
    gallery: [
      { src: '/images/projects/opengrid-p2.webp', caption: 'Concept document — overview and planned core features' },
      { src: '/images/projects/opengrid-p3.webp', caption: 'Concept document — proposed stack and system architecture' },
      { src: '/images/projects/opengrid-p4.webp', caption: 'Concept document — six-phase roadmap (all planned)' },
    ],
    galleryNote: 'Pages from the OpenGrid concept document. There is no running software to screenshot yet.',
    visual: 'opengrid',
    source: 'OpenGrid Concept Document v1.0 (Nov 2026) — technologies listed are the proposed stack',
  },
  {
    id: 'newslens',
    tone: 'active',
    index: '08',
    title: 'NewsLens',
    subtitle: 'RAG-based, evidence-grounded news analysis',
    category: 'NLP · Information Retrieval · Claim Verification',
    kind: 'system',
    status: 'Phase 1 vertical slice',
    summary:
      'An evidence-grounded news intelligence platform for Bangladesh news. Articles flow through ingestion, story clustering, claim extraction and cross-source verification — and every verification returns a status, confidence, rationale and evidence, never a bare verdict.',
    highlights: [
      'Source registry of 60 outlets; about two dozen with hand-verified live RSS feeds',
      'Pipeline: fetch → parse → clean → language detect → dedupe → entities → claims → clustering → verification',
      'Explainable Jaccard-similarity story clustering',
      'Cross-source corroboration, wire-copy collapsing and numeric contradiction detection',
      'Human review endpoint for fact-checker overrides',
      'District-wise browsing across all 64 districts; Bangladesh vs. international split',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS'],
    metrics: [
      { value: '60', label: 'Registered sources' },
      { value: '64', label: 'Districts indexed' },
      { value: '9', label: 'Pipeline stages' },
    ],
    repo: { visibility: 'local' },
    gallery: [
      { src: '/images/projects/news-factcheck.webp', caption: 'Fact check — each claim with status, confidence and the “why”' },
      { src: '/images/projects/news-analytics.webp', caption: 'Analytics — pipeline health and claims waiting for verification' },
      { src: '/images/projects/news-sources.webp', caption: 'Source registry — verified vs. unverified feeds' },
      { src: '/images/projects/news-districts.webp', caption: 'District browser — all 64 districts by division' },
    ],
    galleryNote: 'Captured from a local run on its own ingested dataset; counts in the screenshots reflect that run, not a production deployment.',
    visual: 'newslens',
    source: 'NewsLens README (local project)',
  },
  {
    id: 'admin-guide',
    tone: 'active',
    index: '09',
    title: 'Scraping-based LLM Admin Guide',
    subtitle: 'DIU AI academic intelligence engine',
    category: 'RAG · Web Scraping · LLM',
    kind: 'system',
    status: 'Prototype',
    summary:
      'A retrieval-augmented guidance system over public Daffodil International University information and uploaded academic material. Scraped pages and PDFs are cleaned, chunked, embedded and indexed; answers are grounded in retrieved chunks and returned with their sources.',
    highlights: [
      'Safe public-page scraping scripts for university information',
      'PDF upload → extraction → cleaning → chunking → embedding → indexing',
      'ChromaDB vector retrieval with all-MiniLM-L6-v2 embeddings',
      'LLM answers via Grok (xAI) with the source list returned to the UI',
      'Falls back to source-grounded retrieval output when no LLM key is set',
      'Admission guide, course hub, smart search and roadmap views',
    ],
    stack: ['Python', 'FastAPI', 'React', 'ChromaDB', 'SentenceTransformers', 'MongoDB', 'Grok API'],
    links: [{ label: 'Repository', href: 'https://github.com/shahriarreyad/AI_Admission_Guide' }],
    repo: { visibility: 'public', url: 'https://github.com/shahriarreyad/AI_Admission_Guide' },
    gallery: [
      { src: '/images/projects/admin-home.webp', caption: 'Dashboard — DIU AI Academic Intelligence Engine' },
      { src: '/images/projects/admin-assistant.webp', caption: 'AI Academic Assistant with PDF ingestion and source list' },
      { src: '/images/projects/admin-admission.webp', caption: 'Admission & student guide' },
    ],
    galleryNote: 'Frontend captured locally; the assistant panel is shown before a question is asked.',
    visual: 'admin',
    source: 'AI_Admission_Guide README (local project) · public repository',
  },
  {
    id: 'comments-scraper',
    tone: 'active',
    index: '10',
    title: 'Comments Scraper LLM',
    subtitle: 'Social media comment collection & NLP intelligence',
    category: 'Data Engineering · NLP',
    kind: 'data',
    status: 'Prototype',
    summary:
      'A hybrid NLP and AI-routing project for social media posts and comments: collect comments, clean and structure them, then analyse sentiment, risk, urgency, complaint categories, trends and entities — preparing structured data for downstream emotion analysis.',
    highlights: [
      'Comment extraction and dataset collection',
      'Data cleaning and structured data preparation',
      'Sentiment, risk, urgency and complaint-category analysis',
      'Trend and entity intelligence',
      'Hybrid routing with optional Gemini or local Ollama-compatible LLM fallback',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'NLP'],
    links: [{ label: 'Repository', href: 'https://github.com/shahriarreyad/Comments-Scrapter-LLM' }],
    repo: { visibility: 'public', url: 'https://github.com/shahriarreyad/Comments-Scrapter-LLM' },
    gallery: [{ src: '/images/projects/comments-analyzer.webp', caption: 'Post analyzer — Social Media Intelligence Engine (empty state)' }],
    galleryNote: 'Only the interface is shown: the NLP backend could not be started for capture, so no analysis results are displayed.',
    visual: 'comments',
    source: 'Comments-Scrapter-LLM README',
  },
  {
    id: 'february-dataset',
    tone: 'data',
    index: '11',
    title: 'February 2025 Dataset & Labelling',
    subtitle: 'Paired GeoTIFF + screenshot labelling tool',
    category: 'Dataset Engineering · Geospatial',
    kind: 'data',
    status: 'Tool + dataset',
    summary:
      'Draw an area on the map and the app downloads one 10-band Sentinel-1/2 GeoTIFF (February 2025) and one validated high-resolution basemap screenshot of exactly the same rectangle. Polygons drawn on the labelling page are rasterised onto both grids, producing aligned masks for two independent models.',
    highlights: [
      'One 10-band Sentinel-1/2 GeoTIFF per area (Feb 1–28, 2025)',
      'Validated screenshot up to 4096 px; placeholder / no-data tiles are never saved',
      'Polygons saved as GeoJSON (EPSG:4326) and rasterised for the GeoTIFF and screenshot models',
      'Ignore value 255 for out-of-area, no-data and uncertain border pixels',
      'Per-save area statistics with certain / estimated / maximum border analysis',
      '57 labelled area folders; 50 used to train the prototype 10-band U-Net',
    ],
    stack: ['Python', 'Flask', 'Google Earth Engine', 'GeoTIFF', 'GeoJSON', 'Esri World Imagery'],
    metrics: [
      { value: '10', label: 'Bands per GeoTIFF' },
      { value: '57', label: 'Labelled area folders' },
      { value: '2', label: 'Aligned label grids' },
    ],
    links: [{ label: 'Repository', href: 'https://github.com/shahriarreyad/february-2025-dataset' }],
    repo: { visibility: 'public', url: 'https://github.com/shahriarreyad/february-2025-dataset' },
    gallery: [
      { src: '/images/projects/feb-collect.webp', caption: 'Collect page — draw an area over Bangladesh, download GeoTIFF + screenshot' },
      { src: '/images/projects/feb-sample.webp', caption: 'Collected screenshot — Hoanak area, Cox’s Bazar' },
      { src: '/images/projects/feb-sample-labels.webp', caption: 'Same area with hand-drawn tree, water and bare-soil polygons' },
      { src: '/images/projects/feb-labeling.webp', caption: 'Manual labelling page — classes, drawing tools, save & export' },
    ],
    visual: 'february',
    source: 'february-2025-dataset README · Sentinel Tree Monitor README (folder counts)',
  },
  {
    id: 'tree-recognition',
    tone: 'active',
    index: '12',
    title: 'Tree Recognition & Identifier',
    subtitle: 'Tree species classification from images',
    category: 'Computer Vision · Transfer Learning',
    kind: 'research',
    status: 'Trained model + web app',
    summary:
      'An end-to-end species classifier: a user uploads a tree photo, an EfficientNetB4 transfer-learning model returns the predicted class with confidence and top alternatives, and a knowledge chatbot adds context. Served by a Flask REST API with a browser UI.',
    highlights: [
      'EfficientNetB4 transfer learning (TensorFlow / Keras)',
      '20 tree and plant classes, 763 images (645 train / 118 validation)',
      'Class weights to handle imbalance',
      'Top-k predictions with confidence and same-tree verification calibration',
      'Integrated tree-knowledge chatbot',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB4', 'Flask', 'scikit-learn'],
    metrics: [
      { value: '94.1%', label: 'Validation accuracy (118 images)' },
      { value: '20', label: 'Classes' },
      { value: '0.946', label: 'Macro F1' },
    ],
    repo: { visibility: 'local' },
    gallery: [
      { src: '/images/projects/tree-curves.webp', caption: 'Training curves — accuracy and loss by epoch' },
      { src: '/images/projects/tree-confusion.webp', caption: 'Validation confusion matrix — 20 classes' },
    ],
    galleryNote: 'Training artifacts from the model run. The web app could not be started for capture, so no UI screenshot is shown.',
    visual: 'tree',
    source: 'Tree Detection Model 3 — artifacts/training_summary.json, classification_report.txt',
  },
];

export type OtherProject = {
  title: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  image?: string;
  note?: string;
};

export const otherProjects: OtherProject[] = [
  {
    title: 'TenderPack',
    description:
      'Frontend-only tender compliance workspace: validates documents, flags missing or expired requirements, detects duplicates via SHA-256 and builds a submission-ready PDF package. Everything runs in the browser. Built for AI DevFest 2026.',
    stack: ['JavaScript', 'pdf-lib', 'Web Crypto', 'IndexedDB'],
    links: [
      { label: 'Repo', href: 'https://github.com/shahriarreyad/tenderpack-ai-devfest-232-15-691' },
    ],
    image: '/images/projects/tender-package.webp',
  },
  {
    title: 'Smart Escape',
    description:
      'Interactive evacuation-route simulator: import a building JSON, compute minimum-cost routes with Dijkstra, block rooms, corridors and exits, and recalculate automatically. English / Bangla UI, automated self-tests.',
    stack: ['TypeScript', 'SVG', 'Dijkstra'],
    links: [
      { label: 'Live', href: 'https://reyadpuzzle.netlify.app' },
      { label: 'Repo', href: 'https://github.com/shahriarreyad/devfest--CMU80HSG-' },
    ],
    image: '/images/projects/escape.webp',
  },
  {
    title: 'Diabetes Prediction',
    description: 'Flask web app that predicts diabetes risk from eight clinical inputs using an SVM trained on the Pima Indians Diabetes dataset, with alternative models compared.',
    stack: ['Python', 'Flask', 'scikit-learn', 'SVM'],
    links: [{ label: 'Repo', href: 'https://github.com/shahriarreyad/Diabetes-Prediction' }],
    image: '/images/projects/diabetes.webp',
    note: 'Input form only — the prediction backend was not run for this capture.',
  },
  {
    title: 'BashaBook',
    description: 'Home-rental listing website to find homes in a preferred area.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Repo', href: 'https://github.com/shahriarreyad/BashaBook' }],
    image: '/images/projects/basha-1.webp',
  },
  {
    title: 'Doctor Appointment System',
    description: 'Java Swing desktop application for booking doctor appointments.',
    stack: ['Java', 'Swing'],
    links: [{ label: 'Repo', href: 'https://github.com/shahriarreyad/Doctor-Appointment' }],
    note: 'Desktop app — no screenshot available yet.',
  },
  {
    title: 'Library Management',
    description: 'Java application for managing a library’s books and members.',
    stack: ['Java'],
    links: [{ label: 'Repo', href: 'https://github.com/shahriarreyad/Library-Mannagement' }],
    note: 'Desktop app — no screenshot available yet.',
  },
];
