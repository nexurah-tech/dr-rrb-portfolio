import { MetadataRoute } from 'next';
import conditionsData from '@/lib/data/conditions.json';
import { slugify } from '@/lib/utils';
import connectDB from '@/lib/db';
import BlogPost from '@/lib/models/BlogPost';
import locationsData from '@/lib/data/locations.json';

// Helper to clean up those mojibake artifacts from parsing the Word docs
function cleanText(text: string) {
  return text
    .replace(/\?o/g, '"')
    .replace(/\?\?/g, '"')
    .replace(/\?T/g, "'")
    .replace(/\?"/g, "-")
    .replace(/dY`%/g, '• ')
    .replace(/\uFFFD/g, ''); // strip any raw replacement character
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.drrrbpaincare.com';
  
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/education`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/conditions-treated`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/appointments`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const conditionRoutes: MetadataRoute.Sitemap = conditionsData.map((c) => {
    const slug = slugify(cleanText(c.title));
    return {
      url: `${baseUrl}/conditions-treated/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    await connectDB();
    const dbPosts = await BlogPost.find({ published: true }).lean();
    blogRoutes = dbPosts.map((post: any) => {
      const slug = post.slug || slugify(post.title);
      return {
        url: `${baseUrl}/blog/${slug}`,
        lastModified: post.updatedAt || new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error('Failed to generate blog sitemap routes:', error);
  }

  const locationRoutes: MetadataRoute.Sitemap = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...conditionRoutes, ...locationRoutes, ...blogRoutes];
}
