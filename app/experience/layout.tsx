import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: `Clinical Experience | Pain Specialist Chennai`,
    description: `10+ years of interventional pain management experience including National Board fellowship at TNGMSSH Chennai and international training. Learn more.`,
    alternates: {
      canonical: `/experience`,
    },
    openGraph: {
      url: `/experience`,
    },
  };

  return generateSeoMetadata({ path: '/experience', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
