// Personal, employment and education details.
// Primary source: Resume_Reyad_AI_Engineer.pdf (verified). Edit here to update the site.

export const profile = {
  name: 'Rahat Shahriar Reyad',
  shortName: 'Reyad',
  title: 'AI/ML Engineer',
  roles: ['AI/ML Engineer', 'NLP & RAG Developer', 'Computer Vision Researcher'],
  location: 'Dhaka, Bangladesh',
  email: 'shahriarreyad7@gmail.com',
  phone: '+880 1641-183540',
  phoneHref: 'tel:+8801641183540',
  github: 'https://github.com/shahriarreyad',
  githubUser: 'shahriarreyad',
  linkedin: 'https://linkedin.com/in/rahat-shahriar-reyad-566a7720b',
  site: 'https://rahatshahriarreyad.netlify.app',
  resume: '/Rahat_Shahriar_Reyad_Resume.pdf',
  summary:
    'AI Developer and final-year CSE undergraduate focused on LLM applications, Retrieval-Augmented Generation, information extraction and data pipelines — from Bengali hybrid retrieval to satellite-image segmentation.',
};

export const building = [
  'Bengali GraphRAG retrieval pipelines',
  'U-Net tree segmentation from Sentinel-1/2',
  'emotion detection for user comments',
  'document-grounded LLM applications',
  'satellite-imagery datasets at national scale',
];

export const heroStats = [
  { value: '0.943', label: 'Hybrid Recall@10', note: 'Bengali GraphRAG · 1,268 test samples' },
  { value: '144,391', label: '1 km grid cells', note: 'SENTINEL · Bangladesh-wide' },
  { value: '20/20', label: 'Tampered backups detected', note: 'Oracle AI Recovery Guardian' },
  { value: '130', label: 'Automated tests passing', note: 'TransitSense' },
];

export const about = {
  lead:
    'I build AI systems that have to be right about the real world — retrieval that cites its evidence, segmentation models trained on data I collected and labelled, and backends that are tested before they are trusted.',
  blocks: [
    {
      title: 'Who I am',
      body:
        'An AI Developer at Fawz Biz Enterprises and AI/ML Developer at CSE Tech Center, and a final-year Computer Science & Engineering student at Daffodil International University (graduating April 2027).',
    },
    {
      title: 'My journey',
      body:
        'I started with full-stack web projects, moved into machine learning, and now work across NLP and computer vision: Bengali question answering with GraphRAG, and Bangladesh-wide tree monitoring from Sentinel-1/2 imagery.',
    },
    {
      title: 'My approach',
      body:
        'Data first, honest numbers always. I collect and validate my own datasets, report metrics with their test sets, separate research experiments from production systems, and back systems with automated tests.',
    },
  ],
  focus: ['LLM applications & RAG', 'Information retrieval & evaluation', 'Semantic segmentation', 'Remote sensing data pipelines', 'Full-stack AI products'],
};

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  { title: 'Programming', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'AI & Machine Learning', items: ['Machine Learning', 'Deep Learning', 'CNN', 'U-Net', 'Model Training', 'Computer Vision', 'Image Segmentation'] },
  { title: 'LLM & NLP', items: ['LLM Integration', 'RAG', 'GraphRAG', 'Hybrid Retrieval', 'Semantic Search', 'Emotion Detection', 'Text Classification'] },
  { title: 'Information Retrieval', items: ['BM25', 'BGE-M3', 'E5', 'Reranking', 'Recall@K Evaluation'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'REST APIs'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Next.js'] },
  { title: 'Database', items: ['Oracle Database', 'SQL'] },
  { title: 'Data Engineering', items: ['Web Scraping', 'Dataset Collection', 'Data Cleaning', 'Annotation', 'Labelling', 'Data Validation'] },
  { title: 'Geospatial', items: ['Google Earth Engine', 'GeoTIFF', 'NDVI', 'EVI', 'NBR', 'Sentinel-1', 'Sentinel-2', 'MapLibre', 'OSRM'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Automated Testing'] },
];

export type Experience = {
  company: string;
  role: string;
  type: string;
  period: string;
  start: string;
  location: string;
  note?: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: 'Fawz Biz Enterprises',
    role: 'AI Developer',
    type: 'Full-time · Hybrid',
    period: 'Jun 2026 — Present',
    start: '2026-06',
    location: 'Dhaka, Bangladesh',
    points: [
      'Training and evaluating AI models for text analysis.',
      'Emotion detection and classification of user comments.',
      'Developing Retrieval-Augmented Generation pipelines.',
      'Building document-grounded LLM applications.',
      'Social media comment collection, scraping, cleaning and structuring.',
      'Developing AI-powered information extraction workflows.',
    ],
    tags: ['NLP', 'RAG', 'LLM', 'Emotion Detection', 'Web Scraping'],
  },
  {
    company: 'CSE Tech Center',
    role: 'AI/ML Developer',
    type: 'Part-time',
    period: 'May 2026 — Present',
    start: '2026-05',
    location: 'Dhaka, Bangladesh',
    note: 'A concern of Fawz Biz Enterprises (parent company)',
    points: [
      'Preparing satellite imagery datasets.',
      'CNN and U-Net model experiments.',
      'Tree recognition and tracking.',
      'Computer vision model integration with web applications.',
    ],
    tags: ['Computer Vision', 'U-Net', 'CNN', 'Remote Sensing'],
  },
];

export const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Daffodil International University',
    period: 'Graduating April 2027',
    detail: 'Batch 65 · Faculty of Science and Information Technology',
    score: '3.30',
    scale: '/ 4.00 CGPA',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Gazipur Metropolitan College',
    period: '2022',
    detail: 'Higher secondary education',
    score: '4.42',
    scale: '/ 5.00 GPA',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'Ranibilashmoni Government Boys High School',
    period: '2020',
    detail: 'Secondary education',
    score: '4.44',
    scale: '/ 5.00 GPA',
  },
];
