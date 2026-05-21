import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Clinical Experience | Pain Specialist Chennai`,
  description: `10+ years of interventional pain management experience including National Board fellowship at TNGMSSH Chennai and international training. Learn more.`,
  alternates: {
    canonical: `/experience`,
  },
  openGraph: {
    url: `/experience`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
