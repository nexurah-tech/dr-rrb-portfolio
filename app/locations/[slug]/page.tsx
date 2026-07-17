import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import locationsData from '@/lib/data/locations.json';
import LocationDetailClient from './LocationDetailClient';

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

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `/locations/${slug}` },
    openGraph: { 
      url: `/locations/${slug}`,
      title: location.metaTitle,
      description: location.metaDescription
    },
  };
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
    return (
      <main className="min-h-screen bg-slate-50 font-sans flex flex-col items-center justify-center p-4">
        <Navbar variant="solid" />
        <div className="text-center pt-20">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Location Not Found</h1>
          <Link 
            href="/" 
            className="text-[#0F52BA] hover:underline flex items-center justify-center gap-2 font-bold"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return <LocationDetailClient location={location} />;
}
