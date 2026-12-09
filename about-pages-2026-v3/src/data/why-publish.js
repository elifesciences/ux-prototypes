// Shared "Why publish with eLife" cards (used on /about and /about/peer-review).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const whyPublishCards = [
  { image: `${base}/assets/about-card-assessment.png`, title: 'Article-level assessment', description: 'Editors provide a rigorous but fair assessment of every paper we publish.', link: { label: 'About eLife Assessments', href: '/about/assessments' } },
  { image: `${base}/assets/about-card-editors-volker-dotsch.jpg`, title: 'Curated by experts', description: 'Meet the experienced scientists evaluating the research published by eLife.', link: { label: 'Meet eLife’s editors', href: '/about/people' } },
  { image: `${base}/assets/about-card-authors.png`, title: 'Recommended by authors', description: 'Authors from around the world share their reasons for publishing with eLife.', link: { label: 'Why researchers recommend eLife', href: '/about/why-researchers-choose-elife' } },
];
