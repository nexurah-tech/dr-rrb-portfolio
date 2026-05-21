import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Book Appointment | Pain Specialist Singaperumal Koil`,
  description: `Book a pain management consultation at Dr.RRB paincare clinic, Singaperumal Koil, Chennai. Mon–Sat: 10 AM–1 PM & 4–8 PM. Call or WhatsApp today.`,
  alternates: {
    canonical: `/appointments`,
  },
  openGraph: {
    url: `/appointments`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
