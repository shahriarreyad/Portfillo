// Section registry: drives the top navigation, the home index, page titles and routes.

export type SectionId = 'about' | 'skills' | 'experience' | 'research' | 'projects' | 'metrics' | 'github' | 'education' | 'contact';

export type Section = {
  id: SectionId;
  label: string;
  index: string;
  /** One-line description used on the home page index and as the meta description. */
  blurb: string;
};

export const SECTIONS: Section[] = [
  { id: 'about', label: 'About', index: '01', blurb: 'Who I am, how I work and what I focus on.' },
  { id: 'skills', label: 'Skills', index: '02', blurb: 'Ten skill groups, from retrieval to remote sensing.' },
  { id: 'experience', label: 'Experience', index: '03', blurb: 'AI Developer roles at Fawz Biz and CSE Tech Center.' },
  { id: 'research', label: 'Research', index: '04', blurb: 'Sentinel tree monitoring and Bengali GraphRAG.' },
  { id: 'projects', label: 'Projects', index: '05', blurb: '10 featured systems and datasets, 6 more builds.' },
  { id: 'metrics', label: 'Metrics', index: '06', blurb: 'Every verified number, with its test set and source.' },
  { id: 'github', label: 'GitHub', index: '07', blurb: 'Live public repositories, languages and activity.' },
  { id: 'education', label: 'Education', index: '08', blurb: 'B.Sc. CSE at Daffodil International University.' },
  { id: 'contact', label: 'Contact', index: '09', blurb: 'Email, phone, LinkedIn and a message form.' },
];

export const NAV = SECTIONS.filter((s) => s.id !== 'contact');

export const sectionById = (id: string) => SECTIONS.find((s) => s.id === id);
