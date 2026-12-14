/**
 * Site-wide facts used for SEO: page metadata, link previews, sitemap,
 * robots.txt and structured data. Change them here, not in each file.
 */
export const site = {
  /** Production URL — canonical links and previews always point here. */
  url: 'https://vasanthlogu.vercel.app',
  name: 'Vasanth Logu',
  /** Full name, so searches for either name find the site. */
  legalName: 'Vasanth Loganathan',
  jobTitle: 'Full Stack Developer & ML Engineer',
  title: 'Vasanth Logu — Full Stack Developer & ML Engineer',
  description:
    'IT undergraduate at PSG College of Technology building full-stack web apps, machine learning pipelines and AWS cloud tooling. Projects, resume and contact.',
  /** Link-preview image (public/preview.png) and its real size. */
  previewImage: { url: '/preview.png', width: 1838, height: 1033 },
  photo: '/photo.jpg',
  twitterHandle: '@vasanth_5556',
  socials: [
    'https://github.com/Vasanth-Loganathan',
    'https://www.linkedin.com/in/vasanthloganathan/',
    'https://x.com/vasanth_5556',
  ],
  keywords: [
    'Vasanth Logu',
    'Vasanth Loganathan',
    'portfolio',
    'full stack developer',
    'machine learning engineer',
    'software developer',
    'PSG College of Technology',
    'React',
    'Next.js',
    'Spring Boot',
    'FastAPI',
    'Python',
    'Java',
    'AWS',
    'Terraform',
  ],
} as const;
