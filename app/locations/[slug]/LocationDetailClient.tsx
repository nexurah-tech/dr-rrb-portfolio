'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Phone, 
  Award, 
  ShieldCheck, 
  CheckCircle, 
  ChevronDown, 
  Activity, 
  Info, 
  HelpCircle, 
  ArrowRight, 
  Car,
  Compass
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Structured TypeScript interfaces for our Location data
export interface LocationData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  areaServed: string[];
  commuteInfo: {
    time: string;
    route: string;
    distance: string;
    parking: string;
  };
  hero: {
    h1: string;
    subheadline: string;
  };
  serving: {
    h2: string;
    paragraphs: string[];
  };
  conditions: {
    h2: string;
    items: Array<{
      h3: string;
      text: string;
      links: Array<{ text: string; url: string }>;
    }>;
  };
  directions: {
    h2: string;
    paragraphs: string[];
  };
  whyChooseUs: {
    h2: string;
    items: Array<{
      h3: string;
      text: string;
    }>;
    credentials: string[];
  };
  faqs: Array<{
    q: string;
    a: string;
  }>;
  finalCTA: {
    h2: string;
    address: string;
    timings: string;
    details: string;
  };
}

interface LocationDetailClientProps {
  location: LocationData;
}

export default function LocationDetailClient({ location }: LocationDetailClientProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Schema LD+JSON definitions
  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "Dr. RRB Pain Care",
    "url": "https://www.drrrbpaincare.com",
    "logo": "https://www.drrrbpaincare.com/assets/favicon1.png",
    "image": "https://www.drrrbpaincare.com/images/doctor-new.png",
    "telephone": "+91-96773-75851",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1/164, GST Road",
      "addressLocality": "Singaperumal Koil",
      "addressRegion": "Tamil Nadu",
      "postalCode": "603204",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "12.7622342",
      "longitude": "80.0035694"
    },
    "areaServed": location.areaServed.map(area => ({
      "@type": "AdministrativeArea",
      "name": area
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.drrrbpaincare.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Locations",
        "item": `https://www.drrrbpaincare.com/locations/${location.slug}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": location.name,
        "item": `https://www.drrrbpaincare.com/locations/${location.slug}`
      }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-800 relative">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar variant="solid" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-gradient-to-br from-[#0a2850] via-[#081e3d] to-[#040e1d] overflow-hidden text-white border-b border-brand-900/40">
        {/* Decorative ambient blobs */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-[#FFFF99]/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#FFFF99]/30 bg-[#FFFF99]/10 text-[#FFFF99] text-xs font-bold uppercase tracking-widest"
            >
              <MapPin className="size-3.5" />
              Locations Served • {location.name}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-poppins font-black leading-tight tracking-tight text-white"
            >
              {location.hero.h1}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed font-medium font-poppins max-w-2xl"
            >
              {location.hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4"
            >
              <Link href="/appointments" className="w-full sm:w-auto">
                <button
                  id="hero-btn-appointment"
                  className="group relative h-12 w-full sm:w-auto rounded-xl bg-[#FFFF99] px-7 text-[13px] font-black uppercase tracking-widest text-[#0a2850] shadow-[0_8px_25px_rgba(255,255,153,0.15)] transition-all hover:bg-white active:scale-95 flex items-center justify-center gap-2"
                >
                  Book Appointment
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
              <a
                href="https://wa.me/919677375851"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-btn-whatsapp"
                className="h-12 w-full sm:w-auto rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-7 text-[13px] font-black uppercase tracking-widest text-[#FFFF99] hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                WhatsApp Dr. RRB
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVING & COMMUTE STATISTICS */}
      <section className="py-16 sm:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Content Paragraphs */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-black text-brand-500 uppercase tracking-[0.25em]">
                <Activity className="size-4" />
                Local Pain Care Access
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-brand-950 tracking-tight leading-tight">
                {location.serving.h2}
              </h2>
              <div className="w-16 h-1 bg-brand-500 rounded-full" />
              <div className="space-y-4 text-slate-600 leading-relaxed font-medium text-sm sm:text-base">
                {location.serving.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Right: Commute Cards */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-brand-950 to-brand-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-brand-950/20 border border-brand-800/40 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-full blur-xl" />
                
                <h3 className="text-[#FFFF99] text-xs font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Compass className="size-4" />
                  Travel & Commute Details
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#FFFF99]">
                      <Clock className="size-5" />
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Drive Time</p>
                      <p className="text-lg sm:text-xl font-bold text-white">{location.commuteInfo.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#FFFF99]">
                      <Car className="size-5" />
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Primary Commute Route</p>
                      <p className="text-sm sm:text-base font-bold text-white leading-snug">{location.commuteInfo.route}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#FFFF99]">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Estimated Distance</p>
                      <p className="text-sm sm:text-base font-bold text-white">{location.commuteInfo.distance}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#FFFF99]">
                      <CheckCircle className="size-5" />
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Parking availability</p>
                      <p className="text-sm sm:text-base font-bold text-white">{location.commuteInfo.parking}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/60 font-medium">Dr. RRB Pain Care, Singaperumal Koil</span>
                  <a
                    href="https://maps.app.goo.gl/eX9uX2DsGS2TJXZF6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-black uppercase tracking-wider text-[#FFFF99] hover:underline flex items-center gap-1.5"
                  >
                    Open GPS Map
                    <ArrowRight className="size-3" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONDITIONS TREATED SECTION */}
      <section className="py-16 sm:py-24 bg-slate-100 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-black text-brand-500 uppercase tracking-[0.25em] mb-3">
              <ShieldCheck className="size-4" />
              Specialist Treatment Areas
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-brand-950 tracking-tight">
              {location.conditions.h2}
            </h2>
            <div className="w-16 h-1 bg-brand-500 mx-auto rounded-full mt-4 mb-3" />
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              Targeted non-surgical interventions matching international medical benchmarks, available near {location.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {location.conditions.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Styled bullet node */}
                  <div className="size-9 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center group-hover:bg-[#FFFF99] group-hover:text-brand-950 transition-colors duration-300">
                    <Activity className="size-4.5" />
                  </div>
                  
                  <h3 className="text-lg font-poppins font-bold text-brand-950 group-hover:text-brand-500 transition-colors">
                    {item.h3}
                  </h3>
                  
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>

                {/* Styled sub-links to the exact conditions */}
                {item.links && item.links.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                    {item.links.map((link, lIdx) => (
                      <Link 
                        key={lIdx} 
                        href={link.url}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-bold text-[#0F52BA] hover:bg-brand-50 hover:border-brand-300 transition-all"
                      >
                        {link.text}
                        <ArrowRight className="size-3 transition-transform" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DIRECTIONS SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-black text-brand-500 uppercase tracking-[0.25em]">
                <Compass className="size-4" />
                Transit Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-poppins font-black text-brand-950 tracking-tight leading-tight">
                {location.directions.h2}
              </h2>
              <div className="w-16 h-1 bg-brand-500 rounded-full" />
              <div className="space-y-4 text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                {location.directions.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Visual Guide Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-100/50 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-brand-950 font-poppins font-bold text-lg flex items-center gap-2">
                <MapPin className="text-[#0F52BA] size-5" />
                Clinic Location Details
              </h3>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="size-6 bg-brand-100 text-brand-700 font-black text-xs rounded-full flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-brand-950 text-sm">Main Road Landmark</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Located at 1/164 GST Road, Singaperumal Koil, Tamil Nadu 603204 — directly off the main GST Road.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="size-6 bg-brand-100 text-brand-700 font-black text-xs rounded-full flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-brand-950 text-sm">Parking Available</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Spacious, dedicated parking spots are available directly on site for two-wheelers and cars.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="size-6 bg-brand-100 text-brand-700 font-black text-xs rounded-full flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-brand-950 text-sm">Hours</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Open from 10 AM to 1 PM and 4 PM to 8 PM, Monday to Saturday. Walk-ins and bookings welcome.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.app.goo.gl/eX9uX2DsGS2TJXZF6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 bg-[#0F52BA] hover:bg-[#0d47a1] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MapPin className="size-4" />
                  Get Google Directions
                </a>
                <a
                  href="tel:+919677375851"
                  className="flex-1 h-11 border border-slate-300 hover:bg-slate-100 text-brand-950 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="size-4" />
                  Call Clinic Frontdesk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY DR. RRB & CREDENTIALS */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#0a2850] to-brand-950 text-white relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-800/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Reasons why choose */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-black text-[#FFFF99] uppercase tracking-[0.25em]">
                  <Award className="size-4" />
                  Why Choose Dr. RRB Pain Care
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-white tracking-tight leading-tight">
                  {location.whyChooseUs.h2}
                </h2>
                <div className="w-16 h-1 bg-[#FFFF99] rounded-full" />
              </div>

              <div className="space-y-6">
                {location.whyChooseUs.items.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#FFFF99] flex items-center gap-2 font-poppins">
                      <span className="size-5 rounded bg-[#FFFF99]/10 text-[#FFFF99] text-xs flex items-center justify-center shrink-0">{idx+1}</span>
                      {item.h3}
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-medium pl-7">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Credentials highlight card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-800 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-50 rounded-bl-3xl flex items-center justify-center text-brand-600 font-bold shadow-sm">
                  <Award className="size-6" />
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-black text-brand-500 uppercase tracking-widest">Medical Credentials</span>
                    <h3 className="text-xl font-poppins font-black text-brand-950 mt-1 leading-snug">
                      Dr. RajaRajan Balasubramanian
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider leading-relaxed">
                      Dual Board-Certified Specialist
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-slate-100">
                    {location.whyChooseUs.credentials.map((cred, idx) => (
                      <div key={idx} className="flex gap-3 leading-snug">
                        <CheckCircle className="size-4.5 text-[#0F52BA] shrink-0 mt-0.5" />
                        <span className="text-[13px] sm:text-[14px] font-bold text-slate-700">{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                  <Link href="/education">
                    <button className="h-10 bg-brand-50 hover:bg-brand-100 text-brand-600 rounded-xl px-5 text-xs font-black uppercase tracking-wider transition-all inline-flex items-center gap-1.5">
                      View Academic Journey
                      <ArrowRight className="size-3.5" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-black text-brand-500 uppercase tracking-[0.25em] mb-3">
              <HelpCircle className="size-4" />
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-poppins font-black text-brand-950 tracking-tight">
              Patient Inquiries & Answers
            </h2>
            <div className="w-16 h-1 bg-brand-500 mx-auto rounded-full mt-4" />
          </div>

          <div className="space-y-4">
            {location.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className={cn(
                    "border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300",
                    isOpen ? "border-brand-300 shadow-md ring-1 ring-brand-100" : "hover:border-slate-300"
                  )}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left p-5 bg-white hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="text-[14px] sm:text-base font-bold text-brand-950 font-poppins pr-6">
                      {faq.q}
                    </span>
                    <ChevronDown className={cn("size-5 text-slate-400 shrink-0 transition-transform duration-300", isOpen && "rotate-180 text-brand-600")} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed font-medium border-t border-slate-100/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-brand-950 to-[#030d1f] text-white relative border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-black text-[#FFFF99] uppercase tracking-[0.25em]">
              <Info className="size-4" />
              Book Consultations
            </span>
            <h2 className="text-2xl sm:text-4xl font-poppins font-black text-white tracking-tight">
              {location.finalCTA.h2}
            </h2>
            <p className="text-white/60 text-xs sm:text-sm max-w-lg mx-auto">
              Get assessed by a world-class dual board-certified specialist. Take the first step toward a pain-free life today.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-left items-center">
            <div className="space-y-1">
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Clinic Address</p>
              <p className="text-xs font-bold text-white leading-snug">{location.finalCTA.address}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Timings</p>
              <p className="text-xs font-bold text-white">{location.finalCTA.timings}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Commute stats</p>
              <p className="text-xs font-bold text-[#FFFF99]">{location.finalCTA.details}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 pt-4">
            <Link href="/appointments" className="w-full sm:w-auto">
              <button
                id="cta-bottom-appointment"
                className="group relative h-12 w-full sm:w-auto rounded-xl bg-[#FFFF99] px-8 text-[13px] font-black uppercase tracking-widest text-[#0a2850] shadow-[0_8px_25px_rgba(255,255,153,0.15)] transition-all hover:bg-white active:scale-95 flex items-center justify-center gap-2"
              >
                Book Your Consultation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
            <a
              href="https://wa.me/919677375851"
              target="_blank"
              rel="noopener noreferrer"
              id="cta-bottom-whatsapp"
              className="h-12 w-full sm:w-auto rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-8 text-[13px] font-black uppercase tracking-widest text-white hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              WhatsApp Us Today
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
