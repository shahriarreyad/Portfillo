// Fallback used ONLY when the live GitHub REST API is unreachable or rate-limited.
// Captured from https://api.github.com/users/shahriarreyad on the date below.
// The UI labels it as a snapshot so it is never mistaken for live data.

export type GhRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
};

export type GhUser = {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
  created_at: string;
};

export const SNAPSHOT_DATE = '2026-12-13';

export const snapshotUser: GhUser = {
  public_repos: 24,
  followers: 1,
  following: 1,
  html_url: 'https://github.com/shahriarreyad',
  avatar_url: 'https://avatars.githubusercontent.com/u/186621961?v=4',
  created_at: '2024-10-28T17:35:12Z',
};

const r = (
  name: string,
  language: string | null,
  stars: number,
  pushed: string,
  description: string | null = null,
  fork = false,
): GhRepo => ({
  name,
  description,
  language,
  stargazers_count: stars,
  forks_count: 0,
  pushed_at: `${pushed}T00:00:00Z`,
  html_url: `https://github.com/shahriarreyad/${name}`,
  homepage: null,
  fork,
});

export const snapshotRepos: GhRepo[] = [
  r('february-2025-dataset', 'Python', 1, '2026-12-12'),
  r('Recovery-Guardian', 'Python', 1, '2026-12-11'),
  r('ClusterOne-Presentation', 'HTML', 2, '2026-11-16'),
  r('tenderpack-ai-devfest-232-15-691', 'JavaScript', 1, '2026-10-06', 'TenderPack - tender documents. Checked. Organized. Submission-ready. (AI DevFest 2026)'),
  r('devfest--CMU80HSG-', 'TypeScript', 0, '2026-10-05'),
  r('shahriarreyad', null, 0, '2026-09-15', 'Profile README'),
  r('Comments-Scrapter-LLM', 'Python', 1, '2026-06-11'),
  r('DevBlog---a-personal-blogging-platform', null, 1, '2026-06-07'),
  r('reyad-laravel', 'Blade', 0, '2026-06-06'),
  r('skills-copilot-codespaces-vscode', null, 0, '2026-06-01', 'My clone repository'),
  r('Diabetes-Prediction', 'HTML', 1, '2026-04-04', 'Predictions diabetics for normal Human'),
  r('AI_Admission_Guide', 'Python', 1, '2026-04-04', 'This is a project for upcoming DIU admits to guide and about tuition fees'),
  r('Portfillo', 'CSS', 1, '2026-04-04'),
  r('Doctor-Appointment', 'Java', 1, '2026-04-04', 'It is a doctor appointment system where you can book Doctors Appointments'),
  r('Mustaq-', 'CSS', 1, '2026-04-04', 'It is a business website for product selling'),
  r('Library-Mannagement', 'Java', 1, '2026-04-04', 'where we can manage library'),
  r('BashaBook', 'HTML', 1, '2026-04-04', "It's a home book website to easily find any homes in your prefered area."),
  r('electricity-Billing-System', null, 1, '2026-04-04', 'Where we can pay our electricity bills'),
  r('Calculator', null, 1, '2026-01-22', 'Calculator with Compiler design Lex flex and Bison code with frontend Html'),
  r('skills-introduction-to-github', null, 0, '2025-12-01', 'My clone repository'),
  r('sdfgdfg', null, 0, '2025-02-07'),
  r('mycode', null, 0, '2025-02-06'),
  r('Print-a-traingle', null, 0, '2025-01-29', 'This Java program prints a triangle pattern using *.'),
  r('Online-Quiz-System-in-Java', null, 0, '2022-01-29', 'Online Quiz system - JDBC, JSP', true),
];

// Repositories highlighted in the GitHub section (must exist publicly).
export const featuredRepoNames = [
  'Recovery-Guardian',
  'february-2025-dataset',
  'Comments-Scrapter-LLM',
  'ClusterOne-Presentation',
  'tenderpack-ai-devfest-232-15-691',
  'AI_Admission_Guide',
];
