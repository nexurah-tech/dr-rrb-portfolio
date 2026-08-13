import './globals.css';
import type { Metadata } from 'next';
import { Oswald, Open_Sans, Poppins, Roboto, Cormorant_Garamond, IBM_Plex_Sans } from 'next/font/google';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const openSans = Open_Sans({ 
  subsets: ['latin'],
  variable: '--font-open-sans',
});

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm',
});

import { getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Interventional Pain Specialist Chennai | Dr. RRB',
    template: '%s | Dr. RRB Pain Care'
  },
  description: "Chronic pain without surgery? Dr. RajaRajan, Chennai's interventional pain specialist, offers PRP, RF ablation & regenerative care. Book today.",
  keywords: [
    'Interventional Pain Specialist Chennai',
    'Dr RajaRajan Balasubramanian',
    'Pain Specialist Chennai',
    'Best pain doctor south Chennai',
    'Spine specialist Chennai',
    'Back pain treatment Chennai',
    'Sciatica treatment Chennai',
    'Knee pain treatment Chennai',
    'Pain doctor Singaperumal Koil',
    'Pain specialist Maraimalai Nagar',
    'India\'s first dual board certified pain specialist',
    'FIPP certified pain doctor Chennai',
    'Non-surgical back pain treatment Chennai',
    'Slip disc treatment without surgery Chennai',
    'Spondylosis treatment Chennai',
    'PRP therapy for knee pain Chennai',
    'Regenerative medicine specialist India',
    'Epidural steroid injection Chennai',
    'Radiofrequency ablation for back pain',
    'Best spine doctor Singaperumal Koil',
    'Pain management specialist Chengalpattu',
    'Guduvanchery pain clinic',
    'Chronic pain doctor Chennai',
    'Neuropathy treatment Chennai',
    'Arthritis pain specialist Chennai',
    'Cancer pain management Chennai',
    'Minimally invasive spine procedures',
    'FIPP doctor India',
  ],
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Dr. RajaRajan Balasubramanian' }],
  creator: 'Dr. RajaRajan Balasubramanian',
  publisher: 'Dr. RRB Pain Care',
  openGraph: {
    title: 'Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) - Interventional Pain Specialist in Chennai',
    description: 'India\'s First National Board and American Board Certified Interventional Pain and Spine Specialist. Trusted by 4,000+ patients.',
    url: '/',
    siteName: 'Dr. RRB Pain Care',
    images: [
      {
        url: 'https://www.drrrbpaincare.com/assets/logo-3.jpeg?update=20260512',
        width: 1200,
        height: 630,
        alt: 'Dr. RRB Pain Care - Easing Pain, Restoring Life',
      },
      {
        url: 'https://www.drrrbpaincare.com/assets/favicon1.png?update=20260512',
        width: 512,
        height: 512,
        alt: 'Dr. RRB Pain Care Symbol',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) | Pain Specialist Chennai',
    description: 'Interventional Pain and Spine Specialist - Non-surgical treatments for chronic pain.',
    images: ['https://www.drrrbpaincare.com/assets/logo-3.jpeg?update=20260512'],
    creator: '@drrrbpaincare',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  applicationName: 'Dr. RRB Pain Care',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Dr. RRB Pain Care',
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  category: 'Medical',
  classification: 'Medical Specialist',
  verification: {
    google: 'lNmGKL-A9bYLwDyDNPK-6MRY5vxAsPY8X4YOlT_ml-E',
  },
  icons: {
    icon: [
      { url: '/assets/favicon1.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicon1.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/assets/favicon1.png',
    apple: '/assets/favicon1.png',
  },
};

export const viewport = {
  themeColor: '#0a2850',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) - Interventional Pain Specialist",
  "alternateName": "Raj Pain Care",
  "description": "India's First National Board and American Board Certified Interventional Pain and Spine Specialist in Chennai. Specializing in non-surgical treatments for back pain, sciatica, and joint conditions.",
  "url": "https://www.drrrbpaincare.com",
  "telephone": "+919677375851",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1/164, GST Rd, Singaperumal Koil",
    "addressLocality": "Chennai",
    "addressRegion": "Tamil Nadu",
    "postalCode": "603204",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "12.9229",
    "longitude": "80.1275"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "13:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "16:00",
      "closes": "20:00"
    }
  ],
  "sameAs": [
    "https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/",
    "https://share.google/ehaFKzlcnFXNT44dv",
    "https://www.drrrbpaincare.com"
  ],
  "potentialAction": {
    "@type": "ScheduleAction",
    "target": "https://www.drrrbpaincare.com/appointments",
    "name": "Book Appointment",
    "result": {
      "@type": "MedicalAppointment"
    }
  }
};

const physicianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)",
  "medicalSpecialty": "Interventional Pain Management",
  "description": "India's First dual board-certified interventional pain specialist. Expert in minimally invasive spine procedures and regenerative medicine.",
  "url": "https://www.drrrbpaincare.com",
  "image": "https://www.drrrbpaincare.com/images/doctor-new.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Chennai",
    "addressRegion": "Tamil Nadu",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/",
    "https://share.google/ehaFKzlcnFXNT44dv"
  ]
};

import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { Toaster } from 'sonner';



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${openSans.variable} ${poppins.variable} ${roboto.variable} ${cormorant.variable} ${ibmPlexSans.variable}`}>
      <head>
        <meta name="google-site-verification" content="lNmGKL-A9bYLwDyDNPK-6MRY5vxAsPY8X4YOlT_ml-E" />
        {/* Favicons */}
        <link rel="icon" href="/assets/favicon1.png" sizes="any" />
        <link rel="apple-touch-icon" href="/assets/favicon1.png" />
        
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-3EQYNV4216" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3EQYNV4216');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
        />
      </head>
      <body className="font-ibm font-sans antialiased">
        {children}
        <Toaster position="top-center" richColors />
        <FloatingActions />
        <Footer />
      </body>

    </html>
  );
}
