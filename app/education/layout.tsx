import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Education & Credentials | Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) – FIPP, DABRM, DNB Certified',
  description: 'Learn about advanced qualifications of Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) including FIPP, DABRM, FNB, DNB and his training as India\'s first dual board-certified pain specialist.',
  keywords: ['Dr RajaRajan credentials', 'FIPP certified doctor India', 'DABRM certified specialist', 'Pain medicine training India', 'American board certified pain specialist India', 'India\'s first dual board certified pain specialist'],
  robots: {
    index: false,
    follow: false,
  },
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
