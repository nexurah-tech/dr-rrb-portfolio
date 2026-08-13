import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: `Terms & Conditions | Dr. RRB Pain Care Chennai`,
    description: `Terms and conditions for using the Dr. RRB Pain Care website and appointment booking services in Chennai. Please read before your consultation.`,
    alternates: {
      canonical: `/terms`,
    },
    openGraph: {
      url: `/terms`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };

  return generateSeoMetadata({ path: '/terms', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
