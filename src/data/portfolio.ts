/**
 * Central portfolio data — generated from Shivay Awasthi's updated resume.
 * Every fact on the site comes from this file.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Shivay Awasthi',
  displayName: 'Shivay Awasthi',
  firstName: 'SHIVAY',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN AWASTHI ORIGINAL',
  role: 'CS & Data Science Engineer',
  tagline: ['CS & Data Science', 'AI & Full-Stack', 'Java'],
  intro:
    'An Engineering student in Computer Science & Data Science (Graduating 2028) at MPEC Kanpur building multi-LLM applications, security-hardened Flask ML backends, and Java & SQL desktop systems.',
  location: 'Kanpur, Uttar Pradesh',
  email: 'shivayawasthi02@gmail.com',
  phone: '+91 8081265479',
  links: {
    linkedin: 'https://www.linkedin.com/in/shivay0110/',
    github: 'https://github.com/SHIVAY1510',
  },
  resumePdf: '#resume',
  portrait: {
    src: './assets/portrait.jpg',
    srcSet: './assets/portrait.jpg 768w',
    alt: 'Portrait of Shivay Awasthi',
  },
  interests: ['Applied Generative AI', 'Cloud Computing (AWS)', 'Security-Conscious Backends'],
};

export const education = [
  {
    school: 'Maharana Pratap Engineering College (MPEC)',
    place: 'Kanpur',
    degree: 'B.Tech — Computer Science (Data Science)',
    period: '2024 – 2028 (Expected)',
    score: '67.34% (through 4th Sem)',
  },
  {
    school: 'Scholar Mission School (CBSE)',
    place: 'Kanpur',
    degree: 'Class XII',
    period: 'Completed',
    score: '65.8%',
  },
  {
    school: 'S G N D Sikh Academy (CBSE)',
    place: 'Kanpur',
    degree: 'Class X',
    period: 'Completed',
    score: '69.4%',
  },
];

export const experience = [
  {
    company: 'Hackathons & Competitive Builds',
    role: 'Builder & Team CodeHack',
    place: 'National & University Stages',
    period: '11+ Events',
    points: [
      'Smart India AI Agent Hackathon — Built the AshnaAI platform.',
      'Hack-The-Den 2026 — Presented the full-stack Social Media Analyzer.',
      'CODE BUILD 1.0 (Co Build) — Selected for Round 2; Build With Bharat 2.0 (CodeVerse) & The Black-Box Protocol: Stage 02 as Team CodeHack.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'social-media-analyzer',
    title: 'Social Media Analyzer',
    year: '2026',
    genre: 'Full-Stack • Multi-LLM • React & Flask',
    logline: 'A full-stack social media analytics app generating AI content insights with multi-provider API switching.',
    stack: ['React.js', 'Flask', 'Anthropic API', 'Gemini API', 'Groq API'],
    build: [
      'Built a full-stack social media analytics app that generates content insights, with a React.js frontend and Flask backend.',
      'Integrated Anthropic, Gemini and Groq APIs, switching providers as quota limits required; evolved the project from a single HTML prototype into the full app and presented it at Hack-The-Den 2026.',
    ],
    features: [
      'Decoupled React.js frontend + Flask backend',
      'Dynamic LLM provider switching (Anthropic, Gemini, Groq)',
      'Quota-resilient content insight generation',
      'Presented live at Hack-The-Den 2026',
    ],
    metrics: [
      { value: '3', label: 'LLM providers integrated' },
      { value: 'React + Flask', label: 'full-stack architecture' },
      { value: '2026', label: 'Hack-The-Den showcase' },
    ],
    github: 'https://github.com/SHIVAY1510',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'phishing-url-detection',
    title: 'AI-Based Phishing URL Detection',
    year: '2026',
    genre: 'Machine Learning • Flask • AppSec',
    logline: 'An ML-based phishing URL classification system hardened with CSRF, rate limiting, and safe input handling.',
    stack: ['Python', 'Flask', 'Machine Learning', 'CSRF', 'Rate Limiting'],
    build: [
      'Developed a machine learning-based system to classify phishing URLs using a Flask backend.',
      'Conducted a security review and addressed environment credential exposure, ML input handling, and missing CSRF and rate-limiting protections.',
    ],
    features: [
      'ML-based phishing URL classification',
      'Environment credential exposure remediation',
      'ML input sanitization & validation',
      'CSRF protection & API rate limiting',
    ],
    metrics: [
      { value: 'ML + Flask', label: 'classification backend' },
      { value: '4', label: 'security controls hardened' },
      { value: 'AppSec', label: 'audited architecture' },
    ],
    github: 'https://github.com/SHIVAY1510',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'ai-risk-manager',
    title: 'AI Risk Manager',
    year: '2026',
    genre: 'Browser Tooling • AI Safety',
    logline: 'A browser-based tool that detects payment intent in real time, exploring the AI Risk Manager problem space.',
    stack: ['JavaScript', 'Browser Tooling', 'AI Safety'],
    build: [
      'Building a browser-based tool that detects payment intent, exploring the AI Risk Manager problem space.',
      'Designed around identifying financial action boundaries and safeguarding user consent in browser workflows.',
    ],
    features: [
      'Real-time payment intent detection',
      'Browser-native inspection layer',
      'AI safety & consent guardrail exploration',
    ],
    metrics: [
      { value: 'Active', label: 'personal project' },
      { value: 'Browser', label: 'client-side detection' },
    ],
    github: 'https://github.com/SHIVAY1510',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'banking-management-system',
    title: 'Banking Management System',
    year: '2025',
    genre: 'Java • Swing • JDBC • MySQL',
    logline: 'A desktop banking application applying core OOP principles with a Swing GUI and MySQL persistence.',
    stack: ['Java', 'Swing', 'JDBC', 'MySQL'],
    build: [
      'Designed and built a desktop banking application applying core OOP principles, with a Swing-based GUI covering account creation, login, and transaction workflows backed by a MySQL database via JDBC.',
      'Resolved classpath issues for third-party JAR dependencies and debugged JDBC driver, SQL and Swing UI problems to deliver a stable, working application.',
    ],
    features: [
      'Account creation, login & transaction workflows',
      'Core OOP architecture with Swing GUI',
      'MySQL persistence via JDBC driver',
      'Resolved JAR classpath & SQL integration',
    ],
    metrics: [
      { value: 'Java + SQL', label: 'OOP desktop stack' },
      { value: 'JDBC', label: 'relational persistence' },
    ],
    github: 'https://github.com/SHIVAY1510',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'electricity-bill-system',
    title: 'Electricity Bill Management System',
    year: '2025',
    genre: 'Java • OOP • MySQL',
    logline: 'A Java application to calculate and manage electricity bills from unit consumption using structured OOP.',
    stack: ['Java', 'Swing', 'JDBC', 'MySQL'],
    build: [
      'Building a Java application to calculate and manage electricity bills from unit consumption.',
      'Applies OOP design for customer records, tiered tariff calculation, and automated bill generation.',
    ],
    features: [
      'Unit-consumption bill calculation',
      'Customer record management',
      'Tiered tariff & bill generation',
    ],
    metrics: [
      { value: 'OOP', label: 'modular Java design' },
      { value: 'MySQL', label: 'customer & tariff data' },
    ],
    github: 'https://github.com/SHIVAY1510',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'smart-india-ai',
    title: 'AshnaAI Platform',
    org: 'Smart India AI Agent Hackathon',
    detail: 'Built the AshnaAI agentic platform for real-world problem solving.',
    laurel: 'AI Agent Build',
  },
  {
    id: 'hack-the-den',
    title: 'Social Media Analyzer',
    org: 'Hack-The-Den 2026',
    detail: 'Presented the full-stack React.js + Flask + Multi-LLM analytics app live.',
    laurel: '2026 Showcase',
  },
  {
    id: 'code-build',
    title: 'Round 2 Selection',
    org: 'CODE BUILD 1.0 (Co Build)',
    detail: 'Selected for Round 2 in competitive software engineering challenge.',
    laurel: 'Round 2',
  },
  {
    id: 'varchasva-isb',
    title: 'AlgoCoach & Pitch-A-Thon',
    org: 'VARCHASVA & ISB Rajasthan AI Builders',
    detail: 'Built AlgoCoach (DSA practice recommender) at VARCHASVA and pitched an AI waste management app at ISB.',
    laurel: 'Product & Pitch',
  },
  {
    id: 'team-codehack',
    title: 'Team CodeHack',
    org: 'Black-Box Protocol • Build With Bharat 2.0 • Tata Quiz',
    detail: 'Competed in Stage 02 System Matrix (TECHhelp4U), CodeVerse PPT round, Tata Imagination Challenge 2026, Adobe, HP Power Lab 2.0 & CodeBidz.',
    laurel: '11+ Events',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'AWS', name: 'Fundamentals of Generative AI', link: 'https://github.com/SHIVAY1510' },
  {
    issuer: 'AWS',
    name: 'AWS Cloud Practitioner Essentials (Completed; CLF-C02 Prep — EC2, S3, IAM, Pricing, Shared Responsibility)',
    link: 'https://github.com/SHIVAY1510',
  },
  {
    issuer: 'SkillEcted',
    name: 'From Java Beginner to MNC-Ready Developer — Webinar (29 Nov 2026 • ID: 6XVRTXDW)',
    link: 'https://github.com/SHIVAY1510',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & queries',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'OOP & DSA' },
      { name: 'Python', mono: 'Py', note: 'AI & Flask' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend & Python APIs',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Flask', mono: 'Fl' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JSX', mono: 'Jx' },
    ],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud & AI/ML',
    subtitle: 'AWS & Multi-LLM integration',
    skills: [
      { name: 'AWS (EC2, S3, IAM)', mono: 'Aw' },
      { name: 'Generative AI', mono: 'Ai' },
      { name: 'Anthropic API', mono: 'An' },
      { name: 'Gemini API', mono: 'Ge' },
      { name: 'Groq API', mono: 'Gq' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational modeling & JDBC',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'PostgreSQL', mono: 'Pg' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Practices',
    subtitle: 'Security-conscious engineering',
    skills: [
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Eclipse', mono: 'Ec' },
      { name: 'CSRF Protection', mono: 'Cs' },
      { name: 'Rate Limiting', mono: 'Rl' },
      { name: 'Env Config', mono: 'Ev' },
    ],
  },
  {
    id: 'dsa',
    title: 'Problem Solving',
    subtitle: 'HackerRank in Java & Python',
    skills: [
      { name: 'Arrays & Strings', mono: 'Ar' },
      { name: 'Recursion', mono: 'Rc' },
      { name: 'Graphs', mono: 'Gr' },
      { name: 'SQL Queries', mono: 'Sq' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Java: ['Banking Management System', 'Electricity Bill Management System', 'HackerRank DSA'],
  Python: ['Social Media Analyzer', 'AI-Based Phishing URL Detection', 'HackerRank DSA'],
  JavaScript: ['AI Risk Manager', 'Social Media Analyzer'],
  'React.js': ['Social Media Analyzer'],
  Flask: ['Social Media Analyzer', 'AI-Based Phishing URL Detection'],
  'AWS (EC2, S3, IAM)': ['AWS Cloud Practitioner Essentials'],
  'Generative AI': ['AWS Fundamentals of Generative AI', 'AshnaAI Platform'],
  'Anthropic API': ['Social Media Analyzer'],
  'Gemini API': ['Social Media Analyzer'],
  'Groq API': ['Social Media Analyzer'],
  MySQL: ['Banking Management System', 'Electricity Bill Management System'],
  'CSRF Protection': ['AI-Based Phishing URL Detection'],
  'Rate Limiting': ['AI-Based Phishing URL Detection'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'CBSE Academics',
    synopsis: 'Schooling at S G N D Sikh Academy and Scholar Mission School in Kanpur.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Class X & XII',
        description: 'S G N D Sikh Academy (CBSE) Class X (69.4%) and Scholar Mission School (CBSE) Class XII (65.8%).',
        tags: ['CBSE', 'Foundations'],
        runtime: 'Kanpur',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: CS & Data Science',
    period: '2024 – 2028',
    synopsis: 'B.Tech in Computer Science (Data Science) at Maharana Pratap Engineering College (MPEC), Kanpur.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Undergraduate',
        description: 'B.Tech Computer Science (Data Science) at MPEC Kanpur — 67.34% through 4th Semester.',
        tags: ['B.Tech', 'Data Science', '67.34%'],
        runtime: 'Class of 2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Problem Solver',
        description: 'DSA practice on HackerRank in Java and Python covering arrays, strings, recursion, graphs, and SQL.',
        tags: ['Java', 'Python', 'HackerRank'],
        runtime: 'DSA & SQL',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Desktop & Systems Craft',
    period: 'Java + MySQL',
    synopsis: 'Applying core OOP principles, Swing UIs, and JDBC relational persistence.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Banking Management System',
        description: 'Built account creation, login, and transaction workflows backed by MySQL via JDBC; debugged JAR classpaths & SQL.',
        tags: ['Java', 'Swing', 'JDBC', 'MySQL'],
        runtime: 'OOP App',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'Electricity Bill System',
        description: 'Calculated and managed electricity bills from unit consumption with OOP customer & tariff modeling.',
        tags: ['Java', 'Swing', 'MySQL'],
        runtime: 'OOP App',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'AI, Full-Stack & AppSec',
    period: '2026',
    synopsis: 'Shipping multi-LLM web apps, security-audited ML backends, and competing across 11+ hackathons.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Social Media Analyzer',
        description: 'Evolved from a single HTML prototype into React.js + Flask with Anthropic, Gemini & Groq API switching.',
        tags: ['React.js', 'Flask', 'Multi-LLM'],
        runtime: 'Hack-The-Den 2026',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'Phishing Detection & AppSec',
        description: 'Built an ML phishing URL classifier in Flask and hardened credentials, ML input handling, CSRF & rate limiting.',
        tags: ['Flask', 'ML', 'AppSec'],
        runtime: 'Security Review',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'Hackathon Arena',
        description: 'Built AshnaAI (Smart India AI Agent), AlgoCoach (VARCHASVA), and competed as Team CodeHack across national stages.',
        tags: ['AshnaAI', 'AlgoCoach', 'Team CodeHack'],
        runtime: '11+ Events',
        palette: violet,
      },
    ],
  },
  {
    number: 5,
    title: 'Cloud & AI Safety',
    period: 'Now streaming',
    synopsis: 'AWS Cloud Practitioner CLF-C02 preparation and browser-based AI Risk Manager.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'What’s Next',
        description: 'Building AI Risk Manager for payment-intent detection and preparing for AWS CLF-C02 (EC2, S3, IAM).',
        tags: ['AWS CLF-C02', 'AI Risk Manager'],
        runtime: 'In production',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Full-Stack + AI', title: 'Social Media Analyzer', detail: 'React.js + Flask • Anthropic, Gemini & Groq', palette: ocean },
  { label: 'ML + AppSec', title: 'Phishing Detector', detail: 'Flask ML + CSRF, Rate Limiting & Input Hardening', palette: crimson },
  { label: 'AI Agent Build', title: 'AshnaAI Platform', detail: 'Smart India AI Agent Hackathon', palette: violet },
  { label: 'Cloud Credential', title: 'AWS Cloud', detail: 'Cloud Practitioner Essentials & GenAI Fundamentals', palette: amber },
  { label: 'Competitive Round 2', title: 'CODE BUILD 1.0', detail: 'Selected for Round 2 (Co Build)', palette: jade },
  { label: 'Team CodeHack', title: 'Black-Box Protocol', detail: 'Stage 02 System Matrix & CodeVerse PPT', palette: crimson },
  { label: 'DSA Tooling', title: 'AlgoCoach', detail: 'Built at VARCHASVA', palette: ocean },
  { label: 'Java + JDBC', title: 'Banking System', detail: 'Swing GUI + MySQL Persistence', palette: amber },
  { label: 'AI Safety', title: 'AI Risk Manager', detail: 'Browser payment-intent detection', palette: violet },
  { label: 'Problem Solving', title: 'HackerRank DSA', detail: 'Java & Python • Arrays, Graphs & SQL', palette: jade },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CS & Data Science',
    lines: ['Maharana Pratap Engineering College (MPEC), Kanpur', 'Graduating 2028'],
    chips: ['67.34% through 4th Sem'],
  },
  {
    kicker: 'Skills',
    title: 'Java, Python & React.',
    lines: ['React.js, Flask, FastAPI · MySQL, PostgreSQL', 'AWS (EC2, S3, IAM) · Anthropic, Gemini & Groq APIs'],
    chips: ['Java', 'Python', 'React.js', 'Flask', 'AWS', 'MySQL'],
  },
  {
    kicker: 'Originals',
    title: 'Five Projects',
    lines: ['Social Media Analyzer — React.js + Flask + Multi-LLM', 'AI Phishing URL Detector — ML + CSRF & Rate Limiting', 'AI Risk Manager · Banking & Electricity Bill Systems'],
  },
  {
    kicker: 'Hackathons',
    title: '11+ Competitions',
    lines: ['Smart India AI Agent (AshnaAI) · Hack-The-Den 2026', 'CODE BUILD 1.0 (Round 2) · Black-Box Protocol · Tata Quiz'],
  },
  {
    kicker: 'Certified',
    title: 'AWS Foundations',
    lines: ['Fundamentals of Generative AI — AWS', 'AWS Cloud Practitioner Essentials (CLF-C02 Prep)'],
  },
];

export type ProfileId = 'shivay' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'shivay',
    name: 'Shivay',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, hackathons & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • MPEC Kanpur', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2025–2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Hackathons & Certs', meta: `11+ Hackathons • ${certifications.length} AWS Certs`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & print', palette: violet },
};
