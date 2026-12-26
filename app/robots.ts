import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/llms.txt',
          '/.well-known/',
          '/api/openapi.json',
          '/api/mcp',
          '/api/appointments/availability',
        ],
        disallow: [
          '/admin/',
          '/blog-admin/',
          '/api/',
        ],
      },
      {
        userAgent: ['facebookexternalhit', 'Facebot'],
        allow: '/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
