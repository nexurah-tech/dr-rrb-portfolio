import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Appointment | Dr. RajaRajan Balasubramanian – Pain Specialist Chennai',
  description: 'Book your consultation with Dr. RRB, Chennai\'s leading interventional pain specialist. Non-surgical treatments for chronic pain, spine issues, and joint conditions.',
  keywords: ['Book pain doctor Chennai', 'Appointment interventional pain specialist', 'Consult Dr RajaRajan Balasubramanian', 'Best interventional pain doctor between Tambaram and Chengalpattu', 'Pain clinic near Mahindra World City'],
};

export default function AppointmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
