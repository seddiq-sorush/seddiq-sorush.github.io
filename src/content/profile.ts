/**
 * Who I am, in one place. Used by the hero, nav, footer, SEO/JSON-LD, the
 * résumé page and the command palette. Keep in sync with public/resume.pdf.
 */
export const profile = {
  name: 'Seddiq Sorush',
  initials: 'SS',
  role: 'Lead Software Engineer',
  specialty: 'Full-stack, cloud & distributed systems',
  yearsExperience: '10+',

  /** Hero headline: what I do, in one line. */
  positioning: 'I lead teams that build and modernize the systems people depend on.',
  /** Hero value statement: two sentences, from the résumé summary. */
  summary:
    '10+ years shipping software end to end — React and TypeScript front ends, services in Java, Python, C# and Node, and the cloud infrastructure that runs them. Across e-commerce, healthcare and government: platforms serving millions, and mission-critical systems where accuracy matters.',

  /** Résumé summary paragraph — verbatim from the PDF. */
  resumeSummary:
    'Lead software engineer with 10+ years designing, building, and shipping software end to end, from React and TypeScript front ends to backend services in Java, Python, C#, and Node, plus the cloud infrastructure that runs them. Builds scalable, reliable systems with the APIs, data models, and integrations behind them, and leads engineering teams through architecture, code review, mentoring, and standards. Experience spans e-commerce, healthcare, and government, including high-traffic platforms serving millions and mission-critical systems where accuracy matters. Currently building hands-on with AI, including model APIs, retrieval, and fine-tuning, on a strong foundation of distributed systems and secure design.',

  location: 'San Francisco Bay Area',
  availability: 'Open to Senior, Staff & Lead roles · Bay Area or remote',
  workAuthorization: 'Fully work authorized · no visa sponsorship required',

  /** Recognizable names for the hero proof line. */
  notableOrgs: ['Apple', 'Williams-Sonoma', 'U.S. Dept. of State', 'Sacramento County'],

  email: 'seddiq.sorush.contact@gmail.com',
  resumePdf: '/resume.pdf',
  /** Filename used when the PDF is downloaded. */
  resumeFileName: 'Seddiq-Sorush-Resume.pdf',

  links: {
    linkedin: 'https://www.linkedin.com/in/seddiqsorush',
    github: 'https://github.com/podcoder',
    x: 'https://x.com/SeddiqSorush',
    youtube: 'https://www.youtube.com/@podcoder',
  },
  xHandle: '@SeddiqSorush',

  education: {
    degree: 'B.Tech, Electronics Engineering',
    school: 'University of Pune',
    years: '2012–2016',
  },

  certifications: [
    { name: 'Nanodegree, AI Engineering with Claude', issuer: 'Udacity', year: '2026' },
    { name: 'Nanodegree, Generative AI', issuer: 'Udacity', year: '2026' },
  ],

  teaching: {
    title: 'Adjunct Instructor',
    org: 'California Institute of Applied Technology',
    since: '2023',
    subjects: 'data structures, algorithms and web technologies',
  },
} as const;

export const site = {
  url: 'https://seddiq-sorush.github.io',
  title: `${profile.name} — ${profile.role}`,
  description: `${profile.role} (${profile.yearsExperience} years) building and modernizing the systems people depend on — e-commerce platforms serving millions, healthcare records, national identity systems, and public-sector modernization. ${profile.location}.`,
} as const;
