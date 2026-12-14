/**
 * Site-wide facts used for SEO: page metadata, link previews, sitemap,
 * robots.txt and structured data. Change them here, not in each file.
 */
export const site = {
  /** Production URL — canonical links and previews always point here. */
  url: 'https://vasanthlogu.vercel.app',
  name: 'Vasanth Loganathan',
  /** Short name used before — kept so searches for it still find the site. */
  alternateName: 'Vasanth Logu',
  jobTitle: 'Software Engineer',
  title: 'Vasanth Loganathan — Software Engineer',
  description:
    'Software engineer and incoming Analyst at BNY. AI observability and Spring modernization at BNY, plus full-stack, ML and cloud projects. B.Tech IT, PSG Tech.',
  /** Link-preview image (public/preview.png) and its real size. */
  previewImage: { url: '/preview.png', width: 1200, height: 630 },
  twitterHandle: '@vasanth_5556',
  socials: [
    'https://github.com/Vasanth-Loganathan',
    'https://www.linkedin.com/in/vasanthloganathan/',
    'https://x.com/vasanth_5556',
  ],
  keywords: [
    'Vasanth Loganathan',
    'Vasanth Logu',
    'portfolio',
    'software engineer',
    'full stack developer',
    'machine learning engineer',
    'PSG College of Technology',
    'React',
    'Next.js',
    'Spring Boot',
    'Spring WebFlux',
    'OpenTelemetry',
    'FastAPI',
    'Python',
    'Java',
    'AWS',
    'Terraform',
  ],
} as const;
