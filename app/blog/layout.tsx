import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Pain Management Blog Chennai | Expert Insights`,
  description: `Expert articles on back pain, sciatica, PRP therapy, RF ablation and chronic pain by Chennai's leading interventional pain specialist. Read now.`,
  alternates: {
    canonical: `/blog`,
  },
  openGraph: {
    url: `/blog`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
