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
          '/blog/',
          '/privacy-policy/',
          '/terms/',
          '/appointments/',
          '/experience/',
          '/education/',
          '/conditionsTreated/',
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
