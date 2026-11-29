import type { MetadataRoute } from 'next';
import { absoluteURL } from '../lib/seo';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/'], disallow: ['/admin', '/api/', '/q/'] },
    sitemap: absoluteURL('/sitemap.xml'),
  };
}
