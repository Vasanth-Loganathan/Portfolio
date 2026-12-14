/**
 * Everything the portfolio says about Vasanth, in one place.
 * Edit here to update the site — components only render this data.
 */

/* ─── Profile ─────────────────────────────────────────────────────────── */

export const profile = {
  name: 'Vasanth Loganathan',
  role: 'Software Engineer',
  focus: 'Full stack · ML · Cloud · Observability',
  tagline:
    'I build apps, train models and deploy them to the cloud — sometimes all in one weekend.',
  /** Short status shown in the top bar */
  status: 'incoming Analyst @ BNY',
  email: 'vasanthloganathan5657@gmail.com',
  github: 'https://github.com/Vasanth-Loganathan',
  linkedin: 'https://www.linkedin.com/in/vasanthloganathan/',
  twitter: 'https://x.com/vasanth_5556',
  twitterHandle: '@vasanth_5556',
};

export const kpis: { label: string; value: string; sub: string }[] = [
  { label: 'Offer', value: 'Analyst', sub: 'BNY' },
  { label: 'Internships', value: '2', sub: 'BNY · Cogensoft' },
  { label: 'Projects', value: '14', sub: '6 featured · rest on GitHub' },
  { label: 'CGPA', value: '8.69', sub: 'B.Tech IT · PSG Tech' },
];

/* ─── Experience ──────────────────────────────────────────────────────── */

export type Role = {
  id: string;
  org: string;
  title: string;
  when: string;
  kind: 'work' | 'education';
  status: { label: string; tone: 'ok' | 'pending' | 'muted' };
  highlight?: string;
  points: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    id: 'bny',
    org: 'BNY Mellon Technology Pvt Ltd',
    title: 'Software Development Engineer Intern',
    when: 'May 2026 – Jun 2026',
    kind: 'work',
    status: { label: 'completed', tone: 'muted' },
    highlight: 'Received a full-time Analyst offer',
    points: [
      'Built an AI observability platform that pulls Splunk, AppDynamics, GitLab, Jira and Teams into one dashboard, with AI root-cause analysis and code-fix suggestions.',
      'Automated migrating enterprise Spring apps to Java 25, Spring Framework 7 and Spring Boot 4 with an LLM-assisted workflow.',
      'Built AI-assisted conversion of Spring MVC services to Spring WebFlux.',
      'Added OpenTelemetry distributed tracing across Spring Boot microservices.',
    ],
    tech: ['Java', 'Python', 'Spring Boot', 'Spring WebFlux', 'OpenTelemetry', 'Splunk', 'AppDynamics', 'GitLab', 'Jira', 'Power Automate'],
  },
  {
    id: 'cogensoft',
    org: 'Cogensoft System Pvt Ltd',
    title: 'Software Intern',
    when: 'Dec 2025 – Apr 2026',
    kind: 'work',
    status: { label: 'completed', tone: 'muted' },
    points: [
      'Built a fully functional conversational infrastructure provisioning agent for AWS — plain-English requests turned into Terraform-managed infrastructure, with a cost estimate before anything is deployed.',
    ],
    tech: ['Python', 'AWS Lex', 'AWS Lambda', 'Terraform', 'Infracost', 'Gemini API'],
  },
  {
    id: 'psg',
    org: 'PSG College of Technology',
    title: 'B.Tech Information Technology',
    when: '2023 – 2027',
    kind: 'education',
    status: { label: 'CGPA 8.69', tone: 'ok' },
    points: [],
    tech: [],
  },
];

/* ─── Services (projects) ─────────────────────────────────────────────── */

export type Service = {
  id: string;
  slug: string;
  title: string;
  kind: string;
  live?: string;
  repo: string;
  team?: boolean;
  headline: string;
  summary: string;
  pipeline: [stage: string, detail: string][];
  stats: [label: string, value: string][];
  stack: string[];
};

export const services: Service[] = [
  {
    id: 'fraud',
    slug: 'fraud-detector',
    title: 'Credit Card Fraud Detector',
    kind: 'ML pipeline',
    repo: 'https://github.com/Vasanth-Loganathan/Credit-Card-Fraud-Detector',
    headline: 'AUPRC 0.9517',
    summary:
      'Flags fraudulent card transactions and explains each decision. Trained on 1.85M transactions where fraud is outnumbered 191 to 1.',
    pipeline: [
      ['ingest', '1.85M transactions'],
      ['features', 'distance · hour · age'],
      ['balance', 'SMOTE'],
      ['model', 'XGBoost + LightGBM'],
      ['explain', 'SHAP per transaction'],
      ['serve', 'Streamlit dashboard'],
    ],
    stats: [
      ['AUPRC', '0.9517'],
      ['Precision', '93%'],
      ['Class imbalance', '191 : 1'],
    ],
    stack: ['Python', 'XGBoost', 'LightGBM', 'SHAP', 'SMOTE', 'Streamlit', 'Plotly'],
  },
  {
    id: 'agrigear',
    slug: 'agrigear-erp',
    title: 'AgriGear ERP',
    kind: 'Full stack',
    live: 'https://agri-gear-frontend.vercel.app/login',
    repo: 'https://github.com/Vasanth-Loganathan/AgriGear-ERP',
    headline: '6 roles · multi-tenant',
    summary:
      'Runs an agricultural machinery booking business end to end — bookings, live GPS, maintenance, automatic invoices and wages, and ROI per machine.',
    pipeline: [
      ['tenant', 'isolated per business'],
      ['book', 'machinery booking'],
      ['track', 'live GPS · Leaflet'],
      ['close job', 'auto invoice + wages'],
      ['maintain', 'request workflow'],
      ['report', 'ROI per machine'],
    ],
    stats: [
      ['User roles', '6'],
      ['Tenancy', 'multi-tenant'],
      ['Status', 'live demo'],
    ],
    stack: ['React 19', 'FastAPI', 'MongoDB', 'JWT', 'Tailwind CSS', 'Leaflet'],
  },
  {
    id: 'aws',
    slug: 'infra-agent',
    title: 'Conversational AWS Provisioning Agent',
    kind: 'Cloud · AI',
    repo: 'https://github.com/MahadhevanS/Conversational-infra-provisioning-agent',
    team: true,
    headline: 'cost shown before deploy',
    summary:
      'Provision AWS resources by describing them in plain English, and see what they will cost before anything is created. Built during the Cogensoft internship.',
    pipeline: [
      ['ask', 'plain-English request'],
      ['interpret', 'Gemini API'],
      ['converse', 'AWS Lex'],
      ['bridge', 'AWS Lambda'],
      ['plan', 'Terraform'],
      ['price', 'Infracost CLI'],
    ],
    stats: [
      ['Interface', 'natural language'],
      ['Infra as code', 'Terraform'],
      ['Cost check', 'before deploy'],
    ],
    stack: ['Python', 'React', 'AWS Lex', 'AWS Lambda', 'Terraform', 'Gemini API'],
  },
  {
    id: 'helmet',
    slug: 'helmet-guard',
    title: 'Helmet Fall Detector',
    kind: 'IoT',
    repo: 'https://github.com/Vasanth-Loganathan/Helmet-Fall-Detector',
    headline: 'runs on-device',
    summary:
      'A motorcycle helmet that detects a crash and messages an emergency contact with the rider’s location.',
    pipeline: [
      ['sense', 'MPU6050 · mic · GPS'],
      ['decide', 'decel ∧ impact ∧ tilt'],
      ['alert', 'Telegram + Maps link'],
      ['local', 'buzzer'],
    ],
    stats: [
      ['Board', 'Pico W'],
      ['Sensors', '3'],
      ['Cloud use', 'Telegram only'],
    ],
    stack: ['MicroPython', 'Raspberry Pi Pico W', 'MPU6050', 'NEO-6M GPS', 'Telegram API'],
  },
  {
    id: 'devhub',
    slug: 'devhub',
    title: 'DevHub',
    kind: 'Full stack',
    repo: 'https://github.com/Vasanth-Loganathan/DevHub',
    headline: '3-tier RBAC',
    summary:
      'One workspace for a dev team’s API docs, live endpoint testing, bug tracking and environment variables.',
    pipeline: [
      ['document', 'API endpoints'],
      ['test', 'backend proxy'],
      ['audit', 'every call logged'],
      ['track', 'Kanban bugs'],
      ['secure', 'JWT · 3 roles'],
      ['configure', 'per-workspace env'],
    ],
    stats: [
      ['Roles', 'Admin · Dev · Viewer'],
      ['Auth', 'JWT'],
      ['Audit trail', 'every request'],
    ],
    stack: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'Supabase'],
  },
  {
    id: 'busease',
    slug: 'busease',
    title: 'BusEase',
    kind: 'Full stack',
    repo: 'https://github.com/Vasanth-Loganathan/BusEase',
    headline: 'JWT · admin CRUD',
    summary: 'Bus ticket booking from route search to seat to admin management.',
    pipeline: [
      ['browse', 'routes'],
      ['check', 'seat availability'],
      ['book', 'JWT-protected'],
      ['feedback', 'reviews · issues'],
      ['admin', 'buses · bookings'],
    ],
    stats: [
      ['Auth', 'JWT middleware'],
      ['Backend', 'Node · Express'],
      ['Database', 'PostgreSQL'],
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'React'],
  },
];

/* ─── Other repositories ──────────────────────────────────────────────
   The site fetches the live list from GitHub (lib/github.ts) and only falls
   back to this copy if that fails. `stack` feeds the Stack section's
   "where is this used" trace. */

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  url: string;
  pushedAt: string;
  homepage?: string | null;
  stack?: string[];
};

const gh = (name: string) => `${profile.github}/${name}`;

export const repos: Repo[] = [
  {
    name: 'flood-mapping',
    description:
      'A controlled study of multi-temporal U-Nets on Kuro Siwo, with cross-dataset evaluation on Sen1Floods11',
    language: 'Jupyter Notebook',
    url: gh('flood-mapping'),
    pushedAt: '2026-11-11',
  },
  {
    name: 'VaultNote',
    description:
      'A privacy-first notes application where your notes are encrypted before being synchronized to your personal cloud storage.',
    language: 'Kotlin',
    url: gh('VaultNote'),
    pushedAt: '2026-10-10',
    stack: ['Kotlin'],
  },
  { name: 'agentkit', description: 'A General Purpose Agent Framework', language: 'Python', url: gh('agentkit'), pushedAt: '2026-09-11', stack: ['Python'] },
  {
    name: 'smart-mining',
    description:
      'A locally simulated Edge–Fog–Cloud system for real-time smart mining safety monitoring, anomaly detection, and centralized data storage.',
    language: 'Python',
    url: gh('smart-mining'),
    pushedAt: '2026-08-25',
    stack: ['Python'],
  },
  {
    name: 'Portfolio',
    description: 'This site.',
    language: 'TypeScript',
    url: gh('Portfolio'),
    pushedAt: '2026-05-09',
    homepage: 'https://vasanthlogu.vercel.app',
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
  },
  { name: 'NewsBot', description: 'A ChatBot Integrated News Web Application', language: 'HTML', url: gh('NewsBot'), pushedAt: '2025-06-26' },
  { name: 'PropEase', description: 'A CLI Based Real Estate Management System', language: 'Python', url: gh('PropEase'), pushedAt: '2025-06-26', stack: ['Python'] },
  { name: 'Calendar', description: 'A CLI Based Calendar Application', language: 'C', url: gh('Calendar'), pushedAt: '2025-06-26', stack: ['C'] },
];

/** Repos deliberately left off the site (samples / experiments). */
export const hiddenRepoNames = new Set(['mapreduce-example', 'websocket-sample']);

/** Repos already shown as services — left out of the repository list. */
export const featuredRepoNames = new Set(
  services.map((s) => s.repo.split('/').pop()!.toLowerCase()),
);

/* ─── Stack ───────────────────────────────────────────────────────────── */

export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'Kotlin', 'C'] },
  { group: 'Backend', items: ['Spring Boot', 'Spring WebFlux', 'Node.js', 'Express', 'FastAPI'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Terraform', 'Infracost', 'GitLab'] },
  { group: 'Observability', items: ['OpenTelemetry', 'Splunk', 'AppDynamics'] },
  { group: 'Data & ML', items: ['Pandas', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Matplotlib', 'Streamlit'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'OracleDB', 'Supabase'] },
  { group: 'IoT', items: ['MicroPython', 'Raspberry Pi Pico W'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Jira', 'Power Automate'] },
];

export type Usage = { label: string; kind: 'internship' | 'project' | 'repo'; href: string };

/**
 * Where each stack item actually shows up, so the Stack section can back
 * every claim with a place. "React" also matches "React 19", "AWS" matches
 * "AWS Lex", and so on.
 */
export function usageOf(tool: string): Usage[] {
  const hit = (list: string[] = []) => list.some((t) => t === tool || t.startsWith(`${tool} `));
  const out: Usage[] = [];
  for (const r of experience) {
    if (r.kind === 'work' && hit(r.tech)) {
      out.push({ label: `${r.org.split(' ')[0]} internship`, kind: 'internship', href: '#experience' });
    }
  }
  for (const s of services) {
    if (hit(s.stack)) out.push({ label: s.title, kind: 'project', href: '#services' });
  }
  for (const r of repos) {
    if (hit(r.stack)) out.push({ label: r.name, kind: 'repo', href: r.url });
  }
  return out;
}

/* ─── Activity log ────────────────────────────────────────────────────── */

export type LogLevel = 'INFO' | 'DEPLOY' | 'SHIP' | 'OFFER' | 'PENDING';

export const activity: { when: string; level: LogLevel; msg: string }[] = [
  { when: '2023', level: 'INFO', msg: 'enrolled — B.Tech Information Technology, PSG College of Technology' },
  { when: '2025-12', level: 'DEPLOY', msg: 'started — Software Intern, Cogensoft System' },
  { when: '2026-04', level: 'SHIP', msg: 'conversational AWS provisioning agent' },
  { when: '2026-05', level: 'DEPLOY', msg: 'started — SDE Intern, BNY Mellon Technology' },
  { when: '2026-06', level: 'SHIP', msg: 'AI observability platform · Java 25 / Spring Boot 4 migration · OpenTelemetry tracing' },
  { when: '2026', level: 'OFFER', msg: 'received — Analyst, BNY' },
  { when: '2027', level: 'PENDING', msg: 'graduate — B.Tech IT' },
];
