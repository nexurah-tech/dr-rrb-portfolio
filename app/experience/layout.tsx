import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clinical Experience | Interventional Pain Specialist Chennai | Dr. RajaRajan, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)',
  description: 'Explore clinical experience of Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) — from National Board Fellowship at TNGMSSH to robotic-guided spine procedures and regenerative medicine expertise.',
  keywords: ['Pain specialist experience Chennai', 'Robot-guided spine surgery India', 'TNGMSSH fellowship', 'Chronic pain clinical experience', 'Pain management clinic Chennai south', 'Interventional pain care Chennai'],
  robots: {
    index: false,
    follow: false,
  },
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
