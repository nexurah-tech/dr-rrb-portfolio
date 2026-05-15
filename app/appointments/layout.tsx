import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Appointment | Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) – Pain Specialist Chennai',
  description: 'Book your consultation with Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA), Chennai\'s leading interventional pain specialist. Non-surgical treatments for chronic pain, spine issues, and joint conditions.',
  keywords: ['Book pain doctor Singaperumal Koil', 'Appointment interventional pain specialist Chennai', 'Consult Dr RajaRajan Balasubramanian', 'Best interventional pain doctor Singaperumal Koil', 'Pain clinic near Mahindra World City', 'Pain doctor Chengalpattu'],
  robots: {
    index: false,
    follow: false,
  },
};

export default function AppointmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
