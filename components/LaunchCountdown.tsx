'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Rocket, Calendar, MapPin, Phone, ShieldCheck } from 'lucide-react';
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

    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a2850] overflow-hidden h-[100dvh] w-screen">




      {/* Background Decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-[#0F52BA]/20 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-[#FFFF99]/10 rounded-full blur-[80px]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#FFFF99_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>


      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-lg sm:max-w-4xl scale-[0.9] sm:scale-100"

      >

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-4 flex flex-col items-center"
        >
          {/* Logo */}
          <div className="relative w-28 h-12 md:w-36 md:h-16 mb-3">
            <Image
              src="/assets/Dr.RRB Logo.png"
              alt="Dr. RRB Pain Care Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Doctor Portrait */}
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#FFFF99]/30 overflow-hidden bg-white/10 backdrop-blur-sm shadow-xl mb-1">
            <Image
              src="/images/doctor.png"
              alt="Dr. RajaRajan Balasubramanian"
              fill
              className="object-cover object-top"
            />
          </div>
        </motion.div>




        <h1 className="text-xl md:text-2xl font-black text-white mb-1.5 tracking-tight leading-tight">
          DR. RAJARAJAN <br className="hidden sm:block" />
          <span className="text-[#FFFF99]">BALASUBRAMANIAN</span>
        </h1>




        
        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#FFFF99] text-[7px] font-black uppercase tracking-[0.4em] mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Official Production Launch
        </div>




        {/* Countdown Grid - Single Row for all screens */}
        <div className="grid grid-cols-4 gap-1.5 md:gap-4 mb-6">



          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-[#FFFF99]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex h-14 w-14 md:h-20 md:w-20 items-center justify-center rounded-lg bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={item.value}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      className="text-xl md:text-3xl font-black text-[#FFFF99] tracking-tighter"
                    >
                      {item.value.toString().padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>



                  
                  {/* Glass Reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
                </div>
              </div>
              <span className="mt-1.5 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/50">{item.label}</span>


            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full mt-4 pt-4 border-t border-white/10">


           <div className="flex items-center gap-2 justify-center md:justify-start">
             <ShieldCheck className="size-4 text-[#FFFF99]" />

             <div className="text-left">
               <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Certification</p>
               <p className="text-[10px] font-bold text-white">Dual Board Certified</p>
             </div>
           </div>
           <div className="flex items-center gap-2 justify-center">
             <MapPin className="size-4 text-[#FFFF99]" />

             <div className="text-left">
               <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Location</p>
               <p className="text-[10px] font-bold text-white">Chennai, Tamil Nadu</p>
             </div>
           </div>
           <div className="flex items-center gap-2 justify-center md:justify-end">
             <Phone className="size-4 text-[#FFFF99]" />

             <div className="text-left">
               <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Inquiries</p>
               <p className="text-[10px] font-bold text-white">+91 96773 75851</p>
             </div>

           </div>
        </div>
      </motion.div>
      
      {/* Static feel - no scroll indicator needed for 100vh fit */}


    </div>
  );
}
