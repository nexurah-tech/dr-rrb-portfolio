import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: 'Conditions Treated | Pain Specialist Chennai – Back Pain, Sciatica, Knee OA & 20+ Conditions',
    description: 'Dr. RajaRajan Balasubramanian treats 20+ pain conditions including sciatica, frozen shoulder, knee arthritis, and CRPS using minimally invasive interventional techniques in Chennai.',
    keywords: [
      'Sciatica treatment Chennai',
      'Knee arthritis treatment Chennai',
      'Back pain specialist Singaperumal Koil',
      'Frozen shoulder specialist Chennai',
      'CRPS treatment India',
      'Pain doctor Singaperumal Koil',
      'Back pain doctor Kattankulathur',
      'Knee pain treatment Guduvancheri',
      'Sciatica doctor Singaperumal Koil'
    ],
    alternates: {
      canonical: `/conditions-treated`,
    },
    openGraph: {
      url: `/conditions-treated`,
    },
  };

  return generateSeoMetadata({ path: '/conditions-treated', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
