import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pain Management Blog | Expert Insights by Dr. RajaRajan Balasubramanian, MD, FNB, FIPP, DABRM',
  description: 'Read expert articles on back pain, sciatica, PRP therapy, radiofrequency ablation and chronic pain management from one of Chennai\'s leading pain specialists.',
  keywords: ['Pain management blog India', 'Sciatica recovery tips', 'PRP therapy insights', 'Chronic pain articles'],
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
