import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/blog-admin/',
        ],
      },
      {
        userAgent: ['facebookexternalhit', 'Facebot'],
        allow: '/',
      },
    ],
    sitemap: 'https://www.drrrbpaincare.com/sitemap.xml',
  };
}
