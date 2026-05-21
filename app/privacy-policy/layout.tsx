import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Privacy Policy | Dr. RRB Pain Care Chennai`,
  description: `Read the privacy policy of Dr. RRB paincare clinic in Chennai. Learn how your personal and medical data is collected, used and protected.`,
  alternates: {
    canonical: `/privacy-policy`,
  },
  openGraph: {
    url: `/privacy-policy`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
