/** "Now" block on the home page: what I'm building and learning. */
export interface NowItem {
  title: string;
  body: string;
  href?: string;
  status: 'done' | 'building' | 'ongoing';
}

export const nowItems: NowItem[] = [
  {
    title: 'AI engineering',
    body: 'Completed Udacity Nanodegrees in AI Engineering with Claude and in Generative AI (2026).',
    status: 'done',
  },
  {
    title: 'Beacon',
    body: 'A Claude API project in Rust and Python. TODO(Sid): one-line description of what it does.',
    status: 'building',
  },
  {
    title: 'Forsat.org',
    body: 'An opportunity platform for Afghan students.',
    href: 'https://forsat.org',
    status: 'ongoing',
  },
  {
    title: 'PodCoder',
    body: 'A YouTube channel teaching software engineering — 3k+ subscribers.',
    href: 'https://www.youtube.com/@podcoder',
    status: 'ongoing',
  },
];
