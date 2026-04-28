import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Education & Credentials | Dr. RajaRajan Balasubramanian – FIPP, DABRM, DNB Certified',
  description: 'Learn about Dr. RRB\'s advanced qualifications including FIPP, DABRM, FNB, DNB and his training as India\'s first dual board-certified pain specialist.',
  keywords: ['Dr RajaRajan credentials', 'FIPP certified doctor India', 'DABRM certified specialist', 'Pain medicine training India', 'American board certified pain specialist India', 'India\'s first dual board certified pain specialist'],
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
