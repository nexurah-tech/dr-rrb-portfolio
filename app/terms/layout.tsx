import { Metadata } from 'next';

export const metadata: Metadata = {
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

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
