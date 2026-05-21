import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Doctor Credentials Chennai | FIPP & DABRM Certified`,
  description: `India's first dual board-certified interventional pain specialist. FIPP (USA), DABRM (USA), FNB Pain Medicine. Learn about Dr. RajaRajan's credentials.`,
  alternates: {
    canonical: `/education`,
  },
  openGraph: {
    url: `/education`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
