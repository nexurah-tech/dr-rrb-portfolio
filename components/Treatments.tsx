'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const treatmentList = [
  { name: 'Neck', img: '/images/treatment/neck.png', desc: 'Expert care for cervical disc issues, neck stiffness, and nerve compression relief.' },
  { name: 'Shoulder', img: '/images/treatment/shoulder.png', desc: 'Comprehensive treatment for rotator cuff injuries, frozen shoulder, and joint pain.' },
  { name: 'Spine', img: '/images/treatment/back.png', desc: 'Precision-guided interventions for lower back pain, sciatica, and disc herniation.' },
  { name: 'Hip', img: '/images/treatment/hip.png', desc: 'Advanced management for hip bursitis, arthritis, and labral tear associated pain.' },
  { name: 'Knee', img: '/images/treatment/knee.png', desc: 'Non-surgical regenerative solutions for ligament injuries and chronic knee arthritis.' },
  { name: 'Foot & Ankle', img: '/images/treatment/foot.png', desc: 'Clinical relief for plantar fasciitis, Achilles tendonitis, and neuropathic foot pain.' },
  { name: 'Headache', img: '/images/treatment/head.png', desc: 'Specialized therapy for chronic migraines, tension headaches, and cluster pain.' },
  { name: 'Wrist', img: '/images/treatment/wrist.png', desc: 'Treatment for carpal tunnel syndrome, tendonitis, and repetitive strain injuries.' },
  { name: 'Elbow', img: '/images/treatment/elbow.png', desc: 'Focus on tennis elbow, golfer’s elbow, and nerve entrapment syndromes.' },
  { name: 'Chest', img: '/images/treatment/chest.png', desc: 'Diagnostic evaluation and care for non-cardiac musculoskeletal chest wall pain.' },
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-2 sm:py-4 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Ultra-Compact Refined Heading test */}
        <div className="flex flex-col items-center mb-5 pt-3">
          <motion.h2 
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="text-2xl sm:text-4xl font-black text-brand-500 font-heading tracking-wide leading-none relative uppercase">
              OUR TREATMENTS
              <div className="absolute -top-1 -right-2 size-1 bg-[#FACC15] rounded-full animate-pulse shadow-[0_0_6px_#FACC15]" />
            </span>
          </motion.h2>
          
          <div className="flex items-center gap-2 mt-2 opacity-40">
            <div className="w-8 h-px bg-slate-100" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Diagnostic Registry</span>
            <div className="w-8 h-px bg-slate-100" />
          </div>
        </div>

        {/* Clinical Blueprint Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-slate-200/60">
          {treatmentList.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              className={cn(
                "flex items-stretch gap-0 transition-all duration-500 group relative bg-white",
                // Grid border mapping
                idx % 2 === 0 ? "lg:border-r border-b border-slate-200/60" : "border-b border-slate-200/60",
                // Remove bottom border from last items to prevent double lines if needed, 
                // but standard grid usually benefits from consistent bottom borders.
              )}
            >
              {/* Image Pod Section */}
              <div className="w-16 sm:w-20 shrink-0 flex items-center justify-center p-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative size-12 sm:size-14 flex items-center justify-center transition-transform duration-700 group-hover:scale-110">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={56}
                    height={56}
                    className="object-contain filter group-hover:brightness-110 transition-all"
                  />
                </div>
              </div>

              {/* Architectural Vertical Divider */}
              <div className="w-px bg-slate-200/60 group-hover:bg-brand-600/30 transition-colors duration-500 my-4" />

              {/* Detailed Content Section */}
              <div className="flex-1 flex flex-col justify-center p-3 sm:p-4 lg:p-5 relative">
                {/* Micro-Interaction Highlight */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-brand-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base sm:text-xl font-black text-brand-950 font-heading tracking-wide leading-none transition-colors group-hover:text-brand-600 uppercase">
                      {item.name}
                    </h3>
                    <div className="hidden sm:block h-px flex-1 bg-slate-50 group-hover:bg-brand-600/10 transition-colors" />
                  </div>
                  
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.desc}
                  </p>
                  

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
