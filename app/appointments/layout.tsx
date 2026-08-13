import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: `Book Appointment | Pain Specialist Singaperumal Koil`,
    description: `Book a pain management consultation at Dr.RRB paincare clinic, Singaperumal Koil, Chennai. Mon–Sat: 10 AM–1 PM & 4–8 PM. Call or WhatsApp today.`,
    alternates: {
      canonical: `/appointments`,
    },
    openGraph: {
      url: `/appointments`,
    },
  };

  return generateSeoMetadata({ path: '/appointments', defaultMetadata: defaultMeta });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
