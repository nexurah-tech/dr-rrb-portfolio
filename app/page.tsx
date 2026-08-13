import { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: 'Interventional Pain Specialist Chennai | Dr. RRB Pain Care',
    description: "Chronic pain without surgery? Dr. RajaRajan Balasubramanian, Chennai's leading interventional pain specialist, offers PRP, RF ablation & regenerative care. Book today.",
    alternates: { canonical: '/' },
    openGraph: {
      url: '/',
      title: 'Dr. RajaRajan Balasubramanian | Interventional Pain Specialist in Chennai',
      description: "India's First National Board and American Board Certified Interventional Pain and Spine Specialist. Trusted by 4,000+ patients.",
    },
  };

  return generateSeoMetadata({ path: '/', defaultMetadata: defaultMeta });
}

export default function HomePage() {
  return <HomePageClient />;
}
