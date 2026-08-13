import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: `Pain Management Blog Chennai | Expert Insights`,
    description: `Expert articles on back pain, sciatica, PRP therapy, RF ablation and chronic pain by Chennai's leading interventional pain specialist. Read now.`,
    alternates: {
      canonical: `/blog`,
    },
    openGraph: {
      url: `/blog`,
    },
  };

  return generateSeoMetadata({ path: '/blog', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
