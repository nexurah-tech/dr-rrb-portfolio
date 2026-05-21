import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import conditionsDataParams from '@/lib/data/conditions.json';
import { slugify } from '@/lib/utils';
import ConditionDetailClient, { RawCondition } from './ConditionDetailClient';

const rawConditions = conditionsDataParams as RawCondition[];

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

import conditionsMetadata from '@/lib/data/conditions-metadata.json';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const condition = rawConditions.find(c => slugify(cleanText(c.title)) === slug);
  
  if (!condition) {
    return {
      title: 'Condition Not Found | Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)',
    };
  }

  const title = cleanText(condition.title);
  
  // Use custom metadata if available
  const customMeta = (conditionsMetadata as any)[slug];
  if (customMeta) {
    return {
      title: customMeta.title,
      description: customMeta.description,
      alternates: { canonical: `/conditions-treated/${slug}` },
      openGraph: { url: `/conditions-treated/${slug}` },
    };
  }

  return {
    title: `${title} Treatment | Pain Specialist Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) Chennai`,
    description: `Specialized non-surgical treatment for ${title}. Learn about symptoms, causes, and advanced interventional care with Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA).`,
    alternates: { canonical: `/conditions-treated/${slug}` },
    openGraph: { url: `/conditions-treated/${slug}` },
  };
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
    return (
      <main className="min-h-screen bg-slate-50 font-jakarta flex flex-col items-center justify-center p-4">
        <Navbar variant="solid" />
        <div className="text-center pt-20">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Condition Not Found</h1>
          <Link 
            href="/conditions-treated" 
            className="text-[#0F52BA] hover:underline flex items-center justify-center gap-2 font-bold"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to All Conditions
          </Link>
        </div>
      </main>
    );
  }

  return <ConditionDetailClient condition={condition} />;
}
