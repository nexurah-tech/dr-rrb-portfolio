import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog Admin | Dr. RRB Pain Care',
  robots: { index: false, follow: false },
};

export default function BlogAdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
