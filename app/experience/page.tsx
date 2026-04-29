'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Activity, Briefcase, Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';

const EXPERIENCE_ROLES = [
  { period: 'Jan 2026 – Present', title: 'Medical Director', org: 'Deepam Medlife Hospital', loc: 'SP Kovil, Chennai', current: true, type: 'Full-time' },
  { period: 'Jun 2025 – Present', title: 'Visiting Consultant Pain Specialist', org: 'Private Hospital', loc: 'T.Nagar, Chennai', current: true, type: 'Consultation' },
  { period: 'Apr 2023 – May 2025', title: 'Fellow — National Board, Pain Medicine', org: 'TN Govt Multi Super Speciality Hospital', loc: 'Chennai, India', current: false, type: 'Fellowship' },
  { period: 'May 2022 – Apr 2023', title: 'Senior Resident, Anaesthesiology', org: 'SRM Medical College', loc: 'Kattankulathur, Tamil Nadu', current: false, type: 'Residency' },
  { period: 'Jan 2022 – Mar 2022', title: 'Fellow, Pain Medicine', org: 'Centre for Spine and Spine Intervention', loc: 'Chennai, India', current: false, type: 'Fellowship' },
  { period: 'Aug 2021 – Dec 2021', title: 'Freelance Anaesthesiologist', org: 'Various Facilities', loc: 'Chennai, India', current: false, type: 'Contract' },
  { period: 'Jun 2021 – Aug 2021', title: 'Junior Registrar', org: 'Kauvery Hospital', loc: 'Alwarpet, Chennai', current: false, type: 'Full-time' },
  { period: 'May 2018 – May 2021', title: 'Junior Resident, Anaesthesiology', org: 'Government Medical College', loc: 'Jhalawar, Rajasthan', current: false, type: 'Residency' },
] as const;

export default function ExperiencePage() {
  const experienceRef = useRef(null);
  const { scrollYProgress: experienceScrollProgress } = useScroll({
    target: experienceRef,
    offset: ['start 0.6', 'end 0.9'],
  });

  const experienceLineScaleY = useTransform(experienceScrollProgress, [0, 1], [0, 1]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar variant="solid" />

      <section
        id="experience"
        ref={experienceRef}
        className="relative font-roboto overflow-hidden bg-gradient-to-b from-[#f0f4fb] via-white to-white pb-16 pt-24 sm:pt-32"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0F52BA]/15 to-transparent" aria-hidden />
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#0F52BA]/[0.055] blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-[#FFFF99]/20 blur-3xl" aria-hidden />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
          >
            <div className="max-w-2xl">
              <span className="mb-2 inline-flex items-center gap-2.5 font-heading text-[10px] font-black uppercase tracking-[0.4em] text-brand-500/80">
                <Activity className="size-3" strokeWidth={2.5} />
                Professional Tenure
              </span>
              <div className="relative">
                <h1 className="relative z-10 font-heading text-3xl sm:text-4xl lg:text-[3rem] font-black tracking-tight text-brand-950 lg:leading-[1.1]">
                  Clinical <span className="text-brand-600">Experience</span>
                </h1>
                <span className="absolute -left-3 -top-6 select-none font-heading text-6xl font-black uppercase tracking-tighter text-brand-500/5 sm:text-7xl lg:text-8xl" aria-hidden>
                  EXPERT
                </span>
              </div>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-500 font-medium sm:text-base">
                A chronological record of clinical excellence across leading medical centres and surgical teams.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-5 w-full lg:max-w-md">
              {[
                { label: 'Roles', value: String(EXPERIENCE_ROLES.length), accent: 'text-[#0F52BA]', icon: Briefcase },
                {
                  label: 'Active',
                  value: String(EXPERIENCE_ROLES.filter((r) => r.current).length),
                  border: 'border-emerald-500/20',
                  accent: 'text-[#007B4B]',
                  bg: 'bg-[#EFFFF6]/80',
                  icon: Activity
                },
                { label: 'Years', value: '10+', accent: 'text-[#0A1A3D]', icon: Calendar },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={cn(
                    'relative flex-1 min-w-0 overflow-hidden group p-3 sm:p-5 rounded-2xl border transition-all duration-500 hover:-translate-y-1',
                    stat.bg ? stat.bg : 'bg-white',
                    stat.border ? stat.border : 'border-slate-100 shadow-[0_8px_30px_rgba(15,82,186,0.06)]'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <p className={cn('font-heading text-2xl sm:text-3xl lg:text-4xl font-black tabular-nums leading-none mb-1', stat.accent)}>
                        {stat.value}
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400/80 group-hover:text-slate-500 transition-colors">
                        {stat.label}
                      </p>
                    </div>
                    <stat.icon
                      className={cn(
                        "size-4 sm:size-6 mt-0.5 transition-all duration-500 shrink-0",
                        stat.bg ? "text-emerald-500/20" : "text-brand-500/10 group-hover:text-brand-500/30"
                      )}
                      strokeWidth={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative mx-auto max-w-5xl">
            {/* Vertical Central Line */}
            <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-[2px] bg-slate-100 md:-translate-x-1/2 overflow-hidden">
              <motion.div
                style={{ scaleY: experienceLineScaleY, originY: 0 }}
                className="absolute inset-0 bg-brand-500 shadow-[0_0_15px_rgba(15,82,186,0.4)]"
              />
            </div>

            <div className="space-y-10 md:space-y-14">
              {EXPERIENCE_ROLES.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={`${item.period}-${item.title}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
                    className="group relative flex flex-col md:grid md:grid-cols-[1fr_80px_1fr] items-center"
                  >
                    {/* Content Side */}
                    <div className={cn(
                      "w-full transition-all duration-500 mb-6 md:mb-0 relative",
                      isEven ? "order-1 md:pr-14 text-left md:text-right pl-14 md:pl-0" : "order-1 md:order-3 md:pl-14 text-left pl-14"
                    )}>
                      {/* Horizontal Connector Line - Refined to 1px */}
                      <div className={cn(
                        "hidden md:block absolute top-[28px] h-px bg-brand-500/30 group-hover:bg-brand-500/60 transition-colors duration-500",
                        isEven ? "right-0 w-14" : "left-0 w-14"
                      )} />

                      <div className={cn(
                        "relative overflow-hidden rounded-[22px] border bg-white shadow-[0_10px_35px_rgba(0,0,0,0.03)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,82,186,0.12)]",
                        item.current ? "border-brand-500/60" : "border-brand-200/40"
                      )}>
                        {/* Accent Pillar */}
                        <div className={cn(
                          "absolute top-0 bottom-0 w-1 bg-brand-500 transform transition-transform duration-500",
                          isEven ? "right-0 translate-x-1 group-hover:translate-x-0" : "left-0 -translate-x-1 group-hover:translate-x-0"
                        )} />

                        <div className="p-5 sm:p-6 lg:p-7">
                          {/* Mobile Period Label - Moved inside card to fix overlap */}
                          <div className="md:hidden mb-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 border border-brand-200 text-brand-700 text-[10px] font-black rounded-lg shadow-sm">
                              <Calendar className="size-3 text-brand-500" />
                              {item.period}
                            </span>
                          </div>
                          <div className={cn("flex flex-col gap-3", isEven ? "items-start md:items-end" : "items-start")}>
                            <div className={cn("flex items-center gap-3", isEven ? "flex-row md:flex-row-reverse" : "flex-row")}>
                              <div className={cn(
                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] border font-heading text-base font-black transition-all duration-500",
                                item.current ? "border-brand-100 bg-brand-50/50 text-brand-600" : "border-slate-100 bg-slate-50 text-slate-400 group-hover:border-brand-100 group-hover:text-brand-500"
                              )}>
                                {item.org[0]}
                              </div>
                              <div className={cn("flex flex-col", isEven ? "md:text-right" : "text-left")}>
                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-500 mb-0.5">
                                  {item.title}
                                </span>
                                <h3 className="font-heading text-lg sm:text-xl font-black tracking-tight text-brand-950 leading-tight">
                                  {item.org}
                                </h3>
                              </div>
                            </div>
                            <div className={cn("flex flex-col gap-1.5", isEven ? "md:text-right" : "text-left")}>
                              <div className={cn("flex items-center gap-2", isEven ? "md:flex-row-reverse" : "flex-row")}>
                                <MapPin className="size-3 text-brand-500/50" />
                                <span className="text-[11px] font-bold text-slate-500">{item.loc}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Line & Beacon Node */}
                    <div className="absolute left-[20px] md:static order-2 flex justify-center h-full">
                      <div className="relative flex items-center justify-center">
                        <div className={cn(
                          "absolute w-6 h-6 rounded-full scale-110 transition-all duration-700",
                          item.current ? "bg-brand-500/10 animate-pulse" : "bg-slate-500/5 group-hover:bg-brand-500/10"
                        )} />
                        <div className={cn(
                          "w-2.5 h-2.5 rounded-full border-2 border-white shadow-lg z-30 transition-transform duration-500 group-hover:scale-125",
                          item.current ? "bg-brand-600 shadow-brand-600/30" : "bg-slate-300 group-hover:bg-brand-600"
                        )} />
                      </div>
                    </div>

                    {/* Period Side */}
                    <div className={cn(
                      "hidden md:flex h-full items-center relative transition-all duration-700",
                      isEven ? "order-3 pl-14" : "order-1 justify-end pr-14"
                    )}>
                      {/* Horizontal Connector Line */}
                      <div className={cn(
                        "hidden md:block absolute top-[28px] h-px bg-brand-500/20",
                        isEven ? "left-0 w-14" : "right-0 w-14"
                      )} />

                      <div className="relative z-10 flex flex-col items-center gap-2">
                        <div className="h-6 w-px bg-gradient-to-b from-transparent to-brand-500/40" />
                        <div className="px-5 py-2 bg-white border-[2.5px] border-brand-600/80 text-brand-700 font-heading text-[13px] font-black rounded-xl shadow-lg flex items-center gap-2 hover:bg-brand-600 hover:text-white transition-colors cursor-default whitespace-nowrap">
                          {item.period}
                        </div>
                        <div className="h-6 w-px bg-gradient-to-t from-transparent to-brand-600/40" />
                      </div>
                    </div>

                    {/* Mobile Period Label Removed from here to fix overlap issue */}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
