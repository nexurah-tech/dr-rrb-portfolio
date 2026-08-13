import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import conditionsDataParams from '@/lib/data/conditions.json';
import { slugify } from '@/lib/utils';
import ConditionDetailClient, { RawCondition } from './ConditionDetailClient';
import conditionsMetadata from '@/lib/data/conditions-metadata.json';
import { generateSeoMetadata, getSiteUrl } from '@/lib/seo';

const rawConditions = conditionsDataParams as RawCondition[];

function cleanText(text: string) {
  return text
    .replace(/\?o/g, '"')
    .replace(/\?\?/g, '"')
    .replace(/\?T/g, "'")
    .replace(/\?"/g, "-")
    .replace(/dY`%/g, '• ')
    .replace(/\uFFFD/g, '');
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const condition = rawConditions.find(c => slugify(cleanText(c.title)) === slug);
  
  if (!condition) {
    return {
      title: 'Condition Not Found | Dr. RajaRajan Balasubramanian',
    };
  }

  const title = cleanText(condition.title);
  const customMeta = (conditionsMetadata as any)[slug];

  const defaultMeta: Metadata = {
    title: customMeta?.title || `${title} Treatment | Pain Specialist Dr. RajaRajan Balasubramanian Chennai`,
    description: customMeta?.description || `Specialized non-surgical treatment for ${title}. Learn about symptoms, causes, and advanced interventional care with Dr. RajaRajan Balasubramanian.`,
    alternates: { canonical: `/conditions-treated/${slug}` },
    openGraph: { url: `/conditions-treated/${slug}` },
  };

  return generateSeoMetadata({ path: `/conditions-treated/${slug}`, defaultMetadata: defaultMeta });
}

export async function generateStaticParams() {
  return rawConditions.map((c) => ({
    slug: slugify(cleanText(c.title)),
  }));
}

export default async function ConditionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const condition = rawConditions.find(c => slugify(cleanText(c.title)) === slug);

  if (!condition) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const cleanTitle = cleanText(condition.title);

  const conditionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: `${cleanTitle} Non-Surgical Treatment`,
    description: `Non-surgical treatment for ${cleanTitle} by Interventional Pain Specialist Dr. RajaRajan Balasubramanian.`,
    url: `${siteUrl}/conditions-treated/${slug}`,
    about: {
      '@type': 'MedicalCondition',
      name: cleanTitle,
    },
    author: {
      '@type': 'Person',
      name: 'Dr. RajaRajan Balasubramanian',
      jobTitle: 'Interventional Pain Specialist',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(conditionJsonLd) }}
      />
      <ConditionDetailClient condition={condition} />
    </>
  );
}
