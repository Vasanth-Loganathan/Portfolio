import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Form endpoint and download route — nothing for search engines there
      disallow: '/api/',
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
