import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: `Doctor Credentials Chennai | FIPP & DABRM Certified`,
    description: `India's first dual board-certified interventional pain specialist. FIPP (USA), DABRM (USA), FNB Pain Medicine. Learn about Dr. RajaRajan's credentials.`,
    alternates: {
      canonical: `/education`,
    },
    openGraph: {
      url: `/education`,
    },
  };

  return generateSeoMetadata({ path: '/education', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
