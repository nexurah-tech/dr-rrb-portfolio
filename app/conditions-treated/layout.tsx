import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conditions Treated | Pain Specialist Chennai – Back Pain, Sciatica, Knee OA & 20+ Conditions',
  description: 'Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) treats 20+ pain conditions including sciatica, frozen shoulder, knee arthritis, and CRPS using minimally invasive interventional techniques in Chennai.',
  keywords: ['Sciatica treatment Chennai', 'Knee arthritis treatment Chennai', 'Back pain specialist Singaperumal Koil', 'Frozen shoulder specialist Chennai', 'CRPS treatment India', 'Pain doctor Singaperumal Koil', 'Back pain doctor Kattankulathur', 'Knee pain treatment Guduvancheri', 'Sciatica doctor Singaperumal Koil'],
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
