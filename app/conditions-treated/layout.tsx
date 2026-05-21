import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Pain Conditions Treated in Chennai | Dr. RRB`,
  description: `20+ pain conditions treated without surgery in Chennai — sciatica, knee arthritis, back pain, frozen shoulder & more. Book a consultation today.`,
  alternates: {
    canonical: `/conditions-treated`,
  },
  openGraph: {
    url: `/conditions-treated`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
