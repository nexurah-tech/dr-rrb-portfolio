import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import locationsData from '@/lib/data/locations.json';
import LocationDetailClient from './LocationDetailClient';
import { generateSeoMetadata, getSiteUrl } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locationsData.find(loc => loc.slug === slug);
  
  if (!location) {
    return {
      title: 'Location Not Found | Dr. RRB Pain Care',
    };
  }

  const defaultMeta: Metadata = {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `/locations/${slug}` },
    openGraph: { 
      url: `/locations/${slug}`,
      title: location.metaTitle,
      description: location.metaDescription
    },
  };

  return generateSeoMetadata({ path: `/locations/${slug}`, defaultMetadata: defaultMeta });
}

export async function generateStaticParams() {
  return locationsData.map((loc) => ({
    slug: loc.slug,
  }));
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const location = locationsData.find(loc => loc.slug === slug);

  if (!location) {
    notFound();
  }

  const siteUrl = getSiteUrl();

  const locationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: `Dr. RRB Pain Care — ${location.name}`,
    description: location.metaDescription,
    url: `${siteUrl}/locations/${slug}`,
    telephone: '+919677375851',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1/164, GST Rd, Singaperumal Koil',
      addressLocality: location.name,
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    areaServed: location.areaServed,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationJsonLd) }}
      />
      <LocationDetailClient location={location} />
    </>
  );
}
