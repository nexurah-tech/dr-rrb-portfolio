import { Metadata } from 'next';
import connectDB from '@/lib/db';
import SeoMetadata, { ISeoMetadata } from '@/lib/models/SeoMetadata';

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (envUrl && envUrl.trim() !== '') {
    return envUrl.replace(/\/+$/, '');
  }
  return 'https://www.drrrbpaincare.com';
}

export async function fetchSeoMetadata(path: string): Promise<ISeoMetadata | null> {
  try {
    await connectDB();
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const record = await SeoMetadata.findOne({ path: cleanPath }).lean();
    return record ? (record as unknown as ISeoMetadata) : null;
  } catch (error) {
    console.error(`Failed to fetch SEO metadata for ${path}:`, error);
    return null;
  }
}

export async function generateSeoMetadata({
  path,
  defaultMetadata,
}: {
  path: string;
  defaultMetadata: Metadata;
}): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const fullCanonicalUrl = `${siteUrl}${cleanPath === '/' ? '' : cleanPath}`;

  const customSeo = await fetchSeoMetadata(cleanPath);

  const title = customSeo?.title || defaultMetadata.title;
  const description = customSeo?.description || defaultMetadata.description;
  const keywords = customSeo?.keywords
    ? customSeo.keywords.split(',').map((k) => k.trim())
    : defaultMetadata.keywords;
  const canonicalUrl = customSeo?.canonicalUrl || fullCanonicalUrl;
  const robots = customSeo?.robots;

  const ogTitle = customSeo?.ogTitle || (typeof title === 'string' ? title : undefined) || defaultMetadata.openGraph?.title;
  const ogDescription = customSeo?.ogDescription || (typeof description === 'string' ? description : undefined) || defaultMetadata.openGraph?.description;
  const ogImage = customSeo?.ogImage;

  const twitterCard = (customSeo?.twitterCard as 'summary' | 'summary_large_image') || (defaultMetadata.twitter as any)?.card || 'summary_large_image';
  const twitterTitle = customSeo?.twitterTitle || ogTitle;
  const twitterDescription = customSeo?.twitterDescription || ogDescription;
  const twitterImage = customSeo?.twitterImage || ogImage;

  const mergedMetadata: Metadata = {
    ...defaultMetadata,
    title,
    description,
    keywords,
    alternates: {
      ...defaultMetadata.alternates,
      canonical: canonicalUrl,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`,
                alt: typeof title === 'string' ? title : 'Dr. RRB Pain Care',
              },
            ],
          }
        : {}),
    },
    twitter: {
      ...defaultMetadata.twitter,
      card: twitterCard,
      title: twitterTitle,
      description: twitterDescription,
      ...(twitterImage
        ? {
            images: [twitterImage.startsWith('http') ? twitterImage : `${siteUrl}${twitterImage}`],
          }
        : {}),
    },
  };

  if (robots) {
    mergedMetadata.robots = robots;
  }

  return mergedMetadata;
}
