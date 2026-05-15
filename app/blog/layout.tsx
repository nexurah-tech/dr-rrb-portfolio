import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pain Management Blog | Expert Insights by Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)',
  description: 'Read expert articles on back pain, sciatica, PRP therapy, radiofrequency ablation and chronic pain management from one of Chennai\'s leading pain specialists.',
  keywords: ['Pain management blog India', 'Sciatica recovery tips', 'PRP therapy insights', 'Chronic pain articles'],
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
