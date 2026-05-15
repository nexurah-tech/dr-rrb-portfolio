import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Dr. RajaRajan Balasubramanian',
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
