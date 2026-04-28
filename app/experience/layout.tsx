import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clinical Experience | Interventional Pain Specialist Chennai | Dr. RajaRajan',
  description: 'Explore Dr. RRB\'s clinical experience — from National Board Fellowship at TNGMSSH to robotic-guided spine procedures and regenerative medicine expertise.',
  keywords: ['Pain specialist experience Chennai', 'Robot-guided spine surgery India', 'TNGMSSH fellowship', 'Chronic pain clinical experience', 'Pain management clinic Chennai south', 'Interventional pain care Chennai'],
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
