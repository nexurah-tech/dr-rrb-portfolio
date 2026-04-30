'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Phone, Instagram } from 'lucide-react';
import Image from 'next/image';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function LaunchCountdown({ launchTime, onLaunch }: { launchTime: string; onLaunch: () => void }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  const units = [
    { label: 'Days', key: 'days' },
    { label: 'Hours', key: 'hours' },
    { label: 'Minutes', key: 'minutes' },
    { label: 'Seconds', key: 'seconds' },
  ] as const;

  useEffect(() => {
    setIsMounted(true);
    const calculateTimeLeft = () => {
      const difference = +new Date(launchTime) - +new Date();
      
      if (difference <= 0) {
        onLaunch();
        return null;
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      if (remaining) {
        setTimeLeft(remaining);
      } else {
        clearInterval(timer);
      }
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [launchTime, onLaunch]);

  if (!isMounted || !timeLeft) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center bg-[#0a2850] overflow-y-auto overflow-x-hidden w-screen h-[100dvh]">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#FFFF99 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      {/* Glow Effects */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-[#FFFF99]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-10 px-4 md:py-16">
        
        {/* Top: Branding */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-2 md:gap-4"
        >
          <div className="relative w-28 h-8 md:w-48 md:h-14">
            <Image 
              src="/assets/Dr.RRB Logo.png" 
              alt="Dr. RRB Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          
          <div className="relative w-20 h-20 md:w-36 md:h-36 rounded-full border-2 border-[#FFFF99]/30 p-1 bg-gradient-to-b from-[#FFFF99]/20 to-transparent">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a2850]">
              <Image 
                src="/images/doctor.png" 
                alt="Dr. RajaRajan Balasubramanian" 
                fill 
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Middle: Countdown */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-2xl flex flex-col items-center"
        >
          <div className="text-center space-y-2 mb-8 md:mb-12">
            <h1 className="text-2xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
              Dr. RajaRajan <br/>
              <span className="text-[#FFFF99]">Balasubramanian</span>
            </h1>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] md:text-xs font-black text-white/80 uppercase tracking-widest">Official Production Launch</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {units.map((unit, idx) => (
              <motion.div 
                key={unit.key}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 md:w-28 md:h-28 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-2xl md:text-5xl font-black text-[#FFFF99] tabular-nums drop-shadow-[0_0_15px_rgba(255,255,153,0.3)]">
                    {String(timeLeft[unit.key as keyof typeof timeLeft]).padStart(2, '0')}
                  </span>
                </div>
                <span className="mt-2 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">{unit.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom: Contacts & Footer */}
        <div className="w-full flex flex-col items-center gap-8 md:gap-12">
          <div className="w-full pt-6 border-t border-white/5">
             {/* Mobile View: Minimalist Icons Only */}
             <div className="flex sm:hidden items-center justify-center gap-10 py-1">
               {[
                 { Icon: ShieldCheck, href: null },
                 { Icon: MapPin, href: null },
                 { Icon: Phone, href: 'tel:+919677375851' },
                 { Icon: Instagram, href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' }
               ].map((item, idx) => (
                 item.href ? (
                   <a key={idx} href={item.href} target="_blank" rel="noopener noreferrer">
                     <item.Icon className="size-5 text-[#FFFF99] opacity-60 hover:opacity-100 transition-opacity" />
                   </a>
                 ) : (
                   <item.Icon key={idx} className="size-5 text-[#FFFF99] opacity-60" />
                 )
               ))}
             </div>

             {/* Desktop View: Full Cards */}
             <div className="hidden sm:grid grid-cols-4 gap-3 w-full">
               {[
                 { icon: ShieldCheck, label: 'Certification', value: 'Dual Board Certified', href: null },
                 { icon: MapPin, label: 'Location', value: 'Chennai, Tamil Nadu', href: null },
                 { icon: Phone, label: 'Inquiries', value: '+91 96773 75851', href: 'tel:+919677375851' },
                 { icon: Instagram, label: 'Social', value: '@dr.rajarajan.b', href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' },
               ].map((item, idx) => (
                 item.href ? (
                   <a key={idx} href={item.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center gap-2 px-3 py-3 rounded-2xl bg-white/[0.03] border border-white/5 group hover:bg-white/[0.06] hover:border-[#FFFF99]/30 transition-all shadow-xl">
                     <item.icon className="size-4 text-[#FFFF99]" />
                     <div>
                       <p className="text-[7px] font-black text-white/30 uppercase tracking-widest mb-0.5">{item.label}</p>
                       <p className="text-[9px] md:text-[10px] font-bold text-white/90 leading-tight">{item.value}</p>
                     </div>
                   </a>
                 ) : (
                   <div key={idx} className="flex flex-col items-center text-center gap-2 px-3 py-3 rounded-2xl bg-white/[0.03] border border-white/5 group">
                     <item.icon className="size-4 text-[#FFFF99]" />
                     <div>
                       <p className="text-[7px] font-black text-white/30 uppercase tracking-widest mb-0.5">{item.label}</p>
                       <p className="text-[9px] md:text-[10px] font-bold text-white/90 leading-tight">{item.value}</p>
                     </div>
                   </div>
                 )
               ))}
             </div>
          </div>

          <div className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-all duration-300">
            <div className="h-px w-8 bg-white/10" />
            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40 whitespace-nowrap">Build by</span>
            <a href="https://cr8ive.in" target="_blank" rel="noopener noreferrer" className="flex items-center font-black tracking-tighter text-sm group">
              <span className="text-white group-hover:text-[#FFFF99] transition-colors">CR</span>
              <span className="text-white/50">8</span>
              <span className="text-white group-hover:text-[#FFFF99] transition-colors">IVE</span>
              <span className="text-[#FFFF99]">.</span>
              <span className="text-white group-hover:text-[#FFFF99] transition-colors">IN</span>
            </a>
            <div className="h-px w-8 bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
