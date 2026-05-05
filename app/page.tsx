'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView, animate } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Quote, ChevronDown, Activity, Target, Microscope, ShieldCheck, Linkedin, Facebook, Instagram, ArrowUpRight, Users, MapPin, HelpCircle, Plus, Star } from 'lucide-react';
import MotionCarousel from '@/components/MotionCarousel';
import Treatments from '@/components/Treatments';
import Navbar from '@/components/Navbar';

import { cn } from '@/lib/utils';



const HERO_BG_URL = '/images/hero-bg.png';
const HERO_DOCTOR_URL = '/images/doctor-new.png';

const FAQ_DATA = [
  {
    q: "What conditions does Dr. RajaRajan Balasubramanian, MD, FNB, FIPP, DABRM treat?",
    a: "Dr. RajaRajan Balasubramanian, MD, FNB, FIPP, DABRM specializes in treating various chronic pain conditions including low back pain, sciatica, knee arthritis (OA), frozen shoulder, cervical radiculopathy, and cancer-related pain using non-surgical interventional techniques."
  },
  {
    q: "Is interventional pain treatment safe?",
    a: "Yes, interventional pain treatments are minimally invasive, precision-guided procedures performed under local anesthesia. They are generally safer than open surgery with significantly lower recovery times."
  },
  {
    q: "Do I need a referral to book an appointment?",
    a: "No, you can directly book a consultation with Dr. RajaRajan Balasubramanian, MD, FNB, FIPP, DABRM for any chronic or acute pain issues you are experiencing."
  },
  {
    q: "What is the difference between interventional pain treatment and surgery?",
    a: "Unlike traditional surgery which involves large incisions and general anesthesia, interventional treatments use precision needles or catheters to deliver medication or therapy directly to the source of pain, avoiding the need for surgery in many cases."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQ_DATA.map(item => ({
    "@type": "Question",
    "name": item.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.a
    }
  }))
};

function StatCounter({ stat, idx }: { stat: any; idx: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, stat.val, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => setDisplayCount(Math.floor(v)),
      });
      return () => controls.stop();
    }
  }, [isInView, stat.val]);

  return (
    <motion.div
      key={idx}
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
      className="group relative bg-white p-4 sm:p-8 rounded-[1.25rem] sm:rounded-[1.5rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(15,82,186,0.08)] flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-8 h-8 sm:w-10 sm:h-10">
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[32px] sm:border-t-[40px] border-t-brand-600 border-l-[32px] sm:border-l-[40px] border-l-transparent opacity-100 group-hover:border-t-brand-700 transition-colors duration-500" />
      </div>

      {/* Icon with Concentric Circles */}
      <div className="relative mb-4 sm:mb-6">
        <div className="absolute inset-0 scale-125 sm:scale-135 rounded-full border border-brand-500/10 group-hover:scale-150 transition-all duration-700" />
        <div className="relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-brand-50/50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-sm border border-brand-100">
          <stat.icon className="size-4 sm:size-5" strokeWidth={2.5} />
        </div>
      </div>
      
      <div className="flex items-baseline gap-0.5 mb-1 sm:mb-1.5">
        <span className="text-2xl sm:text-4xl font-black text-brand-600 tracking-tight transition-transform duration-500 group-hover:scale-105">
          {displayCount}{stat.suffix}
        </span>
      </div>
      
      <div className="flex flex-col text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-600 transition-colors duration-500 leading-tight">
        <span>{stat.label}</span>
        <span className="text-brand-950/70">{stat.sub}</span>
      </div>

      {/* Bottom Accent Bar */}
      <div className="mt-6 h-1 w-6 rounded-full bg-brand-600/20 group-hover:w-10 group-hover:bg-brand-600 transition-all duration-500" />
    </motion.div>
  );
}

export default function Home() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-white relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar variant="transparent" />

      <section id="hero" className="hero-section relative flex min-h-[45vh] sm:min-h-[35vh] lg:min-h-[40vh] items-end justify-center overflow-hidden bg-[#0a2850] pt-12 sm:pt-14 lg:pt-14">
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${HERO_BG_URL}")` }}
          aria-hidden
        />

        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(ellipse 100% 95% at 50% 38%, rgba(15, 82, 186, 0.38) 0%, rgba(15, 82, 186, 0.55) 38%, rgba(5, 26, 61, 0.72) 72%, rgba(5, 26, 61, 0.82) 100%)',
          }}
          aria-hidden
        />

        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtLjU1MiAwLTEgLjQ0OC0xIDF2Mmg0di0yYzAtLjU1Mi0uNDQ4LTEtMS0xaC0yem0tMiA1Yy0uNTUyIDAtMSAuNDQ4LTEgMXYyaDR2LTJjMC0uNTUyLS40NDgtMS0xLTFoLTJ6IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuMDMiLz48L2c+PC9zdmc+')] opacity-[0.08]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-0 pt-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4 lg:items-center">
            <div className="order-2 lg:order-1 space-y-3 font-poppins text-white lg:col-span-6 pb-6 lg:pb-0">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFFF99]">
                  <span className="h-px w-10 bg-[#FFFF99]" />
                  Chennai&apos;s Specialist for Pain-Free Living
                </div>
                <h1 className="text-3xl leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-5xl xl:text-[3.5rem]">
                  <span className="text-white font-bold whitespace-nowrap">Dr. RajaRajan</span>
                  <br />
                  <span className="text-[#FFFF99] font-extrabold">Balasubramanian</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-block px-3 py-1 bg-[#FFFF99]/10 border border-[#FFFF99]/30 rounded-md text-sm md:text-base font-bold text-[#FFFF99] backdrop-blur-sm tracking-widest">MD, FNB</span>
                    <span className="inline-block px-3 py-1 bg-[#FFFF99]/10 border border-[#FFFF99]/30 rounded-md text-sm md:text-base font-bold text-[#FFFF99] backdrop-blur-sm tracking-widest">FIPP, DABRM</span>
                  </div>
                </h1>

              </div>

              <div className="max-w-lg pt-8">
                <div className="flex items-center gap-4 rounded-[1.25rem] border border-[#FFFF99]/30 bg-[#0F52BA]/20 py-3.5 px-5 sm:py-4 sm:px-6 backdrop-blur-sm shadow-md">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#FFFF99]">
                    <Award className="h-5 w-5 sm:h-6 sm:w-6 text-[#FFFF99]" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="text-base font-black leading-tight text-white lg:text-xl tracking-wide">
                      India&apos;s First <span className="font-bold text-[#FFFF99]">Dual Board Certified</span><br className="hidden sm:block" /> Pain Specialist
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium leading-snug text-[#FFFF99]/90">National Board & American Board Certified</p>
                  </div>
                </div>
              </div>

              <div className="max-w-2xl space-y-3 pt-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFFF99] md:text-xs pt-1">
                  Trusted by 4,000+ Patients in Chennai & Tamil Nadu
                </p>
              </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2 lg:pt-4">
                  <Link href="/appointments" className="w-full sm:w-auto">
                    <Button
                      className="group relative h-12 overflow-hidden sm:h-14 w-full sm:w-auto rounded-lg border-0 bg-[#FFFF99] px-6 sm:px-8 text-[13px] sm:text-sm font-medium tracking-wide text-[#0F52BA] shadow-[0_8px_20px_rgba(255,255,153,0.15)] transition-all duration-500"
                    >
                      {/* Hover Sweep */}
                      <div className="absolute inset-0 z-0 h-full w-full origin-left scale-x-0 bg-[#3b82f6] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                      
                      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-500">
                        Book Appointment
                        <ArrowUpRight className="size-4 sm:size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Button>
                  </Link>
                  <a href="tel:+919677375851" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      className="h-12 sm:h-14 w-full sm:w-auto rounded-lg border border-[#FFFF99] bg-transparent px-6 sm:px-8 text-[13px] sm:text-sm font-medium tracking-wide text-[#FFFF99] shadow-none hover:bg-[#FFFF99]/10 hover:text-white hover:-translate-y-0.5 transition-all"
                    >
                      Call: +91 96773 75851
                    </Button>
                  </a>
                </div>


            </div>

            <div className="order-1 lg:order-2 relative flex justify-center self-end group lg:col-span-6 lg:justify-end lg:pr-12">
              <div className="relative w-full max-w-[14.5rem] sm:max-w-[22rem] lg:max-w-[25rem] lg:scale-[0.92] translate-y-0 lg:-translate-x-12 lg:-translate-y-3 xl:max-w-[27rem] xl:-translate-x-16 xl:-translate-y-4">
                {/* Primary Glow Aura */}
                <div
                  className="pointer-events-none absolute left-1/2 top-[5%] z-0 h-[min(85vw,40rem)] w-[min(85vw,40rem)] -translate-x-1/2 rounded-full opacity-90 transition-all duration-1000"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 255, 153, 0.45) 0%, rgba(15, 82, 186, 0.7) 45%, transparent 75%)',
                    filter: 'blur(45px)',
                  }}
                  aria-hidden
                />
                
                {/* Secondary Accent Glow */}
                <div
                  className="pointer-events-none absolute left-1/2 top-[10%] z-0 h-[min(70vw,35rem)] w-[min(70vw,35rem)] -translate-x-1/2 rounded-full opacity-80 mix-blend-screen transition-all duration-1000"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 255, 153, 0.25) 0%, transparent 65%)',
                  }}
                  aria-hidden
                />

                {/* Sharp Accent Halo */}
                <div
                  className="pointer-events-none absolute left-1/2 top-[10%] z-0 h-[min(65vw,25rem)] w-[min(65vw,25rem)] -translate-x-1/2 rounded-full opacity-40 mix-blend-overlay transition-all duration-1000"
                  style={{
                    background: 'radial-gradient(circle, #FFFF99 0%, transparent 60%)',
                    filter: 'blur(35px)',
                  }}
                  aria-hidden
                />

                <Image
                  src={HERO_DOCTOR_URL}
                  alt="Dr. RajaRajan Balasubramanian, MD, FNB, FIPP, DABRM"
                  width={500}
                  height={800}
                  priority
                  className="relative z-10 w-full object-contain transition-all duration-700 ease-out drop-shadow-[0_0_20px_rgba(255,255,153,0.45)] [mask-image:linear-gradient(to_bottom,black_70%,rgba(0,0,0,0.5)_85%,transparent_100%)]"
                />

                {/* Mobile Social Icons - Micro-Positioned Badge Style */}
                <div className="absolute bottom-0 -right-12 z-20 flex flex-col gap-3 sm:hidden">
                  {[
                    { href: 'https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/', Icon: Linkedin, label: 'LinkedIn' },
                    // { href: '#', Icon: Facebook, label: 'Facebook' },
                    { href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', Icon: Instagram, label: 'Instagram' },
                  ].map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="text-[#FFFF99] opacity-90 p-2 bg-brand-950/40 backdrop-blur-md rounded-full border border-[#FFFF99]/20 shadow-lg"
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="pointer-events-none absolute right-6 top-[45%] z-10 hidden -translate-y-1/2 flex-col items-center justify-center xl:flex lg:right-8 xl:right-12 gap-5">
          <div className="h-24 w-[2px] bg-gradient-to-b from-transparent to-[#FFFF99]/30 xl:h-32" />
          <span className="font-heading text-[10px] font-medium uppercase tracking-[0.3em] text-[#FFFF99]/60 [writing-mode:vertical-lr] rotate-180 whitespace-nowrap">
            PAIN MANAGEMENT EXCELLENCE
          </span>
          <div className="h-24 w-[2px] bg-gradient-to-t from-transparent to-[#FFFF99]/30 xl:h-32" />
        </div>

        {/* Desktop Social Icons */}
        <div className="absolute bottom-8 right-6 z-20 hidden items-center gap-3 sm:bottom-6 sm:right-8 sm:gap-5 lg:bottom-2 lg:right-10 lg:flex-row lg:flex">
          <div className="hidden h-[2px] w-12 bg-gradient-to-l from-[#FFFF99]/50 to-transparent sm:block sm:w-20 md:w-32 lg:w-48 xl:w-64" />
          {[
            { href: 'https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/', Icon: Linkedin, label: 'LinkedIn' },
            // { href: '#', Icon: Facebook, label: 'Facebook' },
            { href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', Icon: Instagram, label: 'Instagram' },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-[#FFFF99] opacity-80 transition-all duration-300 hover:scale-110 hover:opacity-100 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFF99] p-1.5 bg-brand-950/20 backdrop-blur-sm rounded-full lg:bg-transparent"
            >
              <Icon className="h-4 w-4 sm:h-7 sm:w-7 md:h-8 md:w-8" strokeWidth={1.5} />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 text-[#FFFF99]/50 transition-colors hover:text-[#FFFF99] sm:bottom-5 sm:block"
          aria-label="Scroll to about"
        >
          <ChevronDown size={36} strokeWidth={1.25} />
        </button>
      </section>

      {/* Journey Stats Section */}
      <section className="py-16 sm:py-20 bg-white relative overflow-hidden border-y border-slate-100">
        {/* Background Patterns & Design Elements */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {/* Subtle Grid */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0F52BA_1px,transparent_1px)] [background-size:32px_32px]" />
          
          {/* Dotted Grids in Corners */}
          <div className="absolute top-10 left-10 opacity-20">
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="2" r="2" fill="#0F52BA" />
              <circle cx="22" cy="2" r="2" fill="#0F52BA" />
              <circle cx="42" cy="2" r="2" fill="#0F52BA" />
              <circle cx="2" cy="22" r="2" fill="#0F52BA" />
              <circle cx="22" cy="22" r="2" fill="#0F52BA" />
              <circle cx="42" cy="22" r="2" fill="#0F52BA" />
              <circle cx="2" cy="42" r="2" fill="#0F52BA" />
              <circle cx="22" cy="42" r="2" fill="#0F52BA" />
              <circle cx="42" cy="42" r="2" fill="#0F52BA" />
            </svg>
          </div>
          <div className="absolute bottom-10 right-10 opacity-20 rotate-180">
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="2" r="2" fill="#0F52BA" />
              <circle cx="22" cy="2" r="2" fill="#0F52BA" />
              <circle cx="42" cy="2" r="2" fill="#0F52BA" />
              <circle cx="2" cy="22" r="2" fill="#0F52BA" />
              <circle cx="22" cy="22" r="2" fill="#0F52BA" />
              <circle cx="42" cy="22" r="2" fill="#0F52BA" />
              <circle cx="2" cy="42" r="2" fill="#0F52BA" />
              <circle cx="22" cy="42" r="2" fill="#0F52BA" />
              <circle cx="42" cy="42" r="2" fill="#0F52BA" />
            </svg>
          </div>

          {/* Abstract Wavy Shapes */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]">
            <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <path d="M400 0C350 50 300 0 250 50C200 100 150 50 100 100C50 150 0 100 0 150V400H400V0Z" fill="url(#gradient-wave)" />
              <defs>
                <linearGradient id="gradient-wave" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F52BA" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-[80px]" />
          <div className="absolute -right-20 bottom-0 w-80 h-80 bg-[#FFFF99]/10 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-brand-600 text-[10px] font-black uppercase tracking-[0.4em] mb-5"
            >
              <span className="w-1 h-1 rounded-full bg-brand-500 animate-pulse" />
              Our Journey
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-950 tracking-tight mb-4"
            >
              PROVEN <span className="text-brand-600">EXCELLENCE</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-w-xl text-slate-500 text-sm sm:text-base font-medium leading-relaxed"
            >
              Years of dedicated service, thousands of patients helped, and a commitment to exceptional healthcare outcomes.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 md:gap-10">
            {[
              { val: 9, label: 'Years Of', sub: 'Experience', icon: Award, suffix: '' },
              { val: 4000, label: 'Patient', sub: 'Seen', icon: Users, suffix: '' },
              { val: 800, label: 'Intervention', sub: 'Procedures', icon: Activity, suffix: '+' },
              { val: 4, label: 'Clinical', sub: 'Centres', icon: MapPin, suffix: '' },
            ].map((stat, idx) => (
              <StatCounter key={idx} stat={stat} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="pt-8 pb-12 bg-white overflow-hidden relative border-b border-slate-50">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header — Modern Left-Aligned */}
          <div className="flex flex-col lg:flex-row lg:items-end gap-4 mb-8">
            {/* Left — Main title */}
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-[10px] font-black text-brand-500 uppercase tracking-[0.4em] mb-3">
                <span className="w-5 h-px bg-brand-400 block" />
                Areas of Practice
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-brand-950 tracking-normal leading-tight">
                Clinical <span className="text-brand-600">Expertise</span>
              </h2>
              <div className="w-8 h-0.5 bg-brand-600 rounded-full mt-2" />
            </div>
            {/* Right — Subtitle */}
            <div className="lg:max-w-xs lg:pb-2 border-l-0 lg:border-l-2 lg:border-brand-100 lg:pl-8">
              <p className="text-base text-slate-500 leading-relaxed">
                Dedicated to restoring quality of life through advanced, evidence-based interventional pain management.
              </p>
            </div>
          </div>

          {/* 3-Column Hub Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px_1fr] gap-4 items-center">

            {/* Left Column — Cards 1 & 2 */}
            <div className="flex flex-col gap-4">
              {[
                {
                  num: "01",
                  icon: <Activity className="w-5 h-5" />,
                  title: "Comprehensive Pain Care",
                  desc: "Extensive experience as a National Board Fellow at TNGMSSH, managing complex outpatient and inpatient pain conditions.",
                },
                {
                  num: "02",
                  icon: <Target className="w-5 h-5" />,
                  title: "Advanced Interventions",
                  desc: "Proficient in minimally invasive spine interventions, radiofrequency ablations, and robotic-guided procedures.",
                }
              ].map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="group/card relative bg-white rounded-2xl overflow-hidden border-2 border-brand-500/20 shadow-sm hover:shadow-[0_20px_50px_rgba(15,82,186,0.12)] transition-all duration-500 hover:-translate-y-1 cursor-default"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500 rounded-r-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                  <span className="absolute -bottom-2 -right-1 text-[50px] sm:text-[60px] font-black text-brand-500/[0.05] select-none leading-none pointer-events-none">{item.num}</span>
                  <div className="relative p-4 sm:p-5 z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 border border-brand-100 group-hover/card:bg-brand-600 group-hover/card:text-white transition-all duration-300 shadow-sm shrink-0">
                        {item.icon}
                      </div>
                      {/* <span className="text-[9px] font-black text-slate-300 tracking-[0.4em] uppercase">{item.num}</span> */}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-brand-950 mb-1.5 tracking-tight group-hover/card:text-brand-600 transition-colors">{item.title}</h3>
                    <div className="w-6 h-[2px] bg-brand-500 rounded-full mb-2.5 group-hover/card:w-12 transition-all duration-500" />
                    <p className="text-[14px] sm:text-[15px] text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </div>

            {/* Center — Physician Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center justify-center overflow-visible lg:translate-x-14 translate-x-0"
            >
              <DotLottieReact
                src="/animations/Doctor.json"
                loop
                autoplay
                className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px]"
              />
            </motion.div>

            {/* Right Column — Cards 3 & 4 */}
            <div className="flex flex-col gap-4">
              {[
                {
                  num: "03",
                  icon: <Microscope className="w-5 h-5" />,
                  title: "Regenerative Medicine",
                  desc: "Specialist in advanced regenerative procedures including PRP, Growth Factor Concentrates, and Bone Marrow Concentrates.",
                },
                {
                  num: "04",
                  icon: <ShieldCheck className="w-5 h-5" />,
                  title: "Clinical Excellence",
                  desc: "Former Senior Resident with deep roots in Anaesthesiology, proficient in CPR and leading clinical teams.",
                }
              ].map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="group/card relative bg-white rounded-2xl overflow-hidden border-2 border-brand-500/20 shadow-sm hover:shadow-[0_20px_50px_rgba(15,82,186,0.12)] transition-all duration-500 hover:-translate-y-1 cursor-default"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-brand-500 rounded-l-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                  <span className="absolute -bottom-2 -right-1 text-[50px] sm:text-[60px] font-black text-brand-500/[0.05] select-none leading-none pointer-events-none">{item.num}</span>
                  <div className="relative p-4 sm:p-5 z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 border border-brand-100 group-hover/card:bg-brand-600 group-hover/card:text-white transition-all duration-300 shadow-sm shrink-0">
                        {item.icon}
                      </div>
                      {/* <span className="text-[9px] font-black text-black-300 tracking-[0.4em] uppercase">{item.num}</span> */}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-brand-950 mb-1.5 tracking-tight group-hover/card:text-brand-600 transition-colors">{item.title}</h3>
                    <div className="w-6 h-[2px] bg-brand-500 rounded-full mb-2.5 group-hover/card:w-12 transition-all duration-500" />
                    <p className="text-[14px] sm:text-[15px] text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Treatments />

      <section
        id="testimonials"
        className="relative overflow-hidden bg-[#ffff99]/10 py-4 sm:py-6 border-t border-slate-100"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 90% 60% at 50% -20%, rgba(15, 82, 186, 0.05), transparent), radial-gradient(circle at 100% 80%, rgba(15, 82, 186, 0.03), transparent 45%)',
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,82,186,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(15,82,186,0.12) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 70% 55% at 50% 40%, black, transparent)',
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex flex-col items-center text-center mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
              Patient Success
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-brand-950 tracking-tight">
              Healing <span className="text-brand-600">Stories</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                text: "After 3 years of sciatica, just two sessions with Dr. RajaRajan changed my life. I can finally walk without pain.",
                location: "Chennai Patient, 44",
                condition: "Sciatica Treatment"
              },
              {
                text: "I was considering surgery for my knee pain. Dr. RajaRajan Balasubramanian's regenerative treatment saved me from the operation table.",
                location: "Tamil Nadu, 56",
                condition: "Knee OA (PRP Therapy)"
              },
              {
                text: "Excellent care for my chronic back pain. The minimally invasive procedure was quick and highly effective.",
                location: "Chennai, 39",
                condition: "Low Back Pain"
              }
            ].map((story, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex gap-1 mb-3 text-[#FACC15]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
                </div>
                <p className="text-base text-slate-600 italic mb-4 leading-relaxed">&quot;{story.text}&quot;</p>
                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs font-black text-brand-950 uppercase tracking-widest">{story.condition}</span>
                  <span className="text-[11px] text-slate-400 font-medium">{story.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-1 lg:gap-8"
          >
            {/* Left Column - Text Content */}
            <div className="text-left space-y-1">
              <div>
                <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-[#ffff99] px-3 py-0.5 text-[9px] font-black uppercase tracking-[0.25em] text-[#083e7a] shadow-sm">
                  <Quote className="size-2.5 text-[#083e7a]/70" strokeWidth={2.5} aria-hidden />
                  Peer endorsements
                </span>
                <h2 className="font-heading text-xl sm:text-2xl lg:text-4xl font-black tracking-tight text-brand-950 leading-[1.05]">
                  Professional <span className="text-brand-600">Citations</span>
                </h2>
              </div>

              <p className="max-w-xl text-[13px] sm:text-[14px] leading-relaxed text-slate-500 font-medium py-2 border-l-4 border-brand-500/20 pl-6 bg-[#ffff99]/40">
                Exceptional medical credentials validated by leading specialists in interventional pain medicine and anaesthesia.
              </p>

              <div className="flex items-center gap-3 pt-0.5">
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#083e7a]/60 whitespace-nowrap bg-[#ffff99]/80 px-3.5 py-1 rounded-full border border-brand-500/10">
                  Distinguished Network
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-brand-200 to-transparent" />
              </div>
            </div>

            {/* Right Column - Animation */}
            <div className="flex justify-center lg:justify-end order-first lg:order-last relative z-0 mb-0 lg:mb-0">
              <div className="relative w-full max-w-[200px] sm:max-w-[200px] lg:max-w-[320px]">
                {/* Decorative background for animation */}
                <div className="absolute inset-0 bg-brand-500/10 rounded-full blur-[40px] lg:blur-[60px]" />
                <DotLottieReact
                  src="/animations/Customer rating app.json"
                  loop
                  autoplay
                  className="w-full h-full relative z-10 scale-[1.6] sm:scale-[1.3] lg:scale-[1.75] lg:translate-x-6 lg:-translate-y-4"
                />
              </div>
            </div>
          </motion.div>

          <MotionCarousel
            testimonials={[
              {
                quote: 'A reliable and knowledgeable doctor, Dr. Rajarajan upholds the highest standards of medical practice.',
                name: 'Dr. G.K. Kumar',
                title: 'HOD and senior consultant, Department of pain medicine',
              },
              {
                quote: 'Dr. Rajarajan is respected for his professionalism, clinical acumen, and patient-centered approach.',
                name: 'Dr. Ashok Kumar',
                title: 'Professor and lead, Department of Anaesthesia and Pain medicine',
              },
              {
                quote: 'Dr. Rajarajan combines medical expertise with genuine empathy, making him an exceptional clinician.',
                name: 'Dr. Dilesh',
                title: 'Senior Pain and regenerative medicine consultant',
              },
              {
                quote: 'A dedicated clinician whose focus on evidence-based pain management and structured patient recovery sets a high standard in our community.',
                name: 'Dr. Kavya',
                title: 'Consultant Pain Physician'
              },
              {
                quote: 'Dr. Rajarajan is highly skilled in procedural precision. His contribution to interventional pain medicine and patient care is truly remarkable.',
                name: 'Dr. Palaniappan',
                title: 'Consultant Intensive Care Physician'
              },{
                quote: 'An exceptional pain specialist with deep expertise in advanced interventional techniques. Dr. Rajarajan consistently demonstrates clinical excellence and dedication.',
                name: 'Dr. Hemanand Krishnamoorthy',
                title: 'Consultant Pain Physician'
              }
            ]}
            options={{ loop: true }}
          />
        </div>
      </section>



      {/* FAQ Section */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
              <HelpCircle className="size-3" />
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-brand-950 tracking-tight">
              Patient <span className="text-brand-600">FAQ</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all hover:shadow-md"
              >
                <details className="w-full">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <h3 className="text-base sm:text-lg font-bold text-brand-950 group-hover:text-brand-600 transition-colors">
                      {item.q}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-all">
                      <Plus className="size-4" />
                    </div>
                  </summary>
                  <div className="px-6 pb-6 text-sm sm:text-base text-slate-500 leading-relaxed">
                    {item.a}
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
