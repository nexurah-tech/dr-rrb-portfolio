'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Card, CardContent } from '@/components/ui/card';
import { Activity, Award, Calendar, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import Image from 'next/image';

const ENGAGEMENT_BLOCKS = [
  {
    year: '2025',
    items: [
      'Faculty in International Regenerative Medicine Conference, REGEN 2025, Hyatt Regency Chennai',
    ],
  },
  {
    year: '2024',
    items: [
      'ReGen, International conference in regenerative medicine, TNGMSSH, Chennai',
      'ISACON south zone, Yercaud',
      'Cervical epidural blood patch for managing spontaneous intracranial hypotension — Prize winning poster in ISACON, Yercaud',
      'American Board of regenerative medicine CME, Mumbai',
    ],
  },
  {
    year: '2023',
    items: [
      'World Institute of Pain',
      'Fluoroscopic cadaveric workshop, MGMC, Mumbai',
      'Fluoroscopic cadaveric workshop on advanced pain and spine intervention, Antalya, Turkey',
    ],
  },
  {
    year: '2022',
    items: ['Indian Society for Study of Pain', 'Ultrasound Upper limb Workshop, Naruvi Hospital'],
  },
  {
    year: '2020',
    items: [
      "Evolution of Boyle's apparatus presented at ISACON Amritsar",
      'Difficult intubation in a patient with a huge thyroid mass presented at ISACON Delhi',
      'ISACON national conference, Amritsar',
    ],
  },
  {
    year: '2018',
    items: ['Indian Society of Anaesthesiologists (Member since 2018)'],
  },
] as const;

const AcademicCard = ({ block, index, isFeature = false }: { block: typeof ENGAGEMENT_BLOCKS[number], index: number, isFeature?: boolean }) => {
  const hasAward = block.items.some(item => item.toLowerCase().includes('prize') || item.toLowerCase().includes('winning'));

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        "group relative flex flex-col rounded-xl border bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-brand-200",
        isFeature ? "p-4 sm:p-8 bg-gradient-to-br from-white to-brand-50/20" : "p-4 sm:p-5",
        hasAward ? "border-brand-200/60 ring-2 ring-brand-500/5" : "border-slate-100"
      )}
    >
      <div className={cn(
        "flex items-center justify-between mb-4 pb-3 border-b border-slate-100/50",
        isFeature && "mb-6 pb-4"
      )}>
        <span className={cn(
          "font-heading font-black tracking-tighter text-brand-950 tabular-nums",
          isFeature ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
        )}>
          {block.year}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-500 transition-colors">
          {block.items.length} {block.items.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      <ul className={cn("space-y-3.5 flex-1", isFeature && "space-y-5")}>
        {block.items.map((line, j) => {
          const isAward = line.toLowerCase().includes('prize') || line.toLowerCase().includes('winning');
          return (
            <li key={j} className={cn(
              "flex gap-3 leading-snug text-slate-600 group-hover:text-slate-900 transition-colors",
              isFeature ? "text-sm sm:text-base" : "text-[13px] sm:text-sm"
            )}>
              <span className={cn(
                "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                isAward ? "bg-[#FFFF99] ring-2 ring-[#FFFF99]/30" : "bg-brand-500 opacity-60"
              )} />
              <span className={cn(
                "font-medium",
                isAward && "text-[#083e7a] font-black"
              )}>
                {line}
                {isAward && <Award className="inline-block ml-1.5 size-3.5 text-[#0F52BA] -mt-0.5" />}
              </span>
            </li>
          );
        })}
      </ul>

      {hasAward && (
        <div className="absolute -right-1 -top-1">
          <div className="h-2.5 w-2.5 rounded-full bg-[#FFFF99] shadow-[0_0_12px_#FFFF99] animate-pulse" />
        </div>
      )}
    </motion.article>
  );
};

export default function EducationPage() {
  const educationRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: educationRef,
    offset: ['start center', 'end 0.9'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const EDUCATION_ITEMS = [
    { year: '2025', title: 'Fellowship in National Board, Pain Medicine', institution: 'National Board of Education, India', animation: 'Medical Shield.json' },
    { year: '2025', title: 'Diplomate in American Board of Regenerative Medicine', institution: 'World Institute of Pain, USA', animation: 'health care concept.json' },
    { year: '2024', title: 'Fellow in Interventional Pain Practice', institution: 'World Institute of Pain, USA', animation: 'online doctor.json' },
    { year: '2023', title: 'Fellowship in Musculoskeletal Ultrasound', institution: 'Aesculap Academy, Germany', animation: 'Medical supplies.json' },
    { year: '2022', title: 'Diplomate in National Board, Anaesthesiology', institution: 'National Board of Education, India', animation: 'Medical App.json' },
    { year: '2022', title: 'Fellowship in Interventional Pain Medicine', institution: 'Centre for Spine and Spine Intervention', animation: 'Prescription docAppoint.json' },
    { year: '2022', title: 'Fellowship in Pain Medicine', institution: 'Aesculap Academy, Germany', animation: 'Heartbeat Lottie Animation.json' },
    { year: '2021', title: 'MD Anaesthesiology', institution: 'Rajasthan University', animation: 'Medical Shield.json' },
    { year: '2016', title: 'MBBS', institution: 'Tamil Nadu Dr MGR University', animation: 'Doctor.json' },
  ] as const;

  return (
    <main className="min-h-screen bg-white">
      <Navbar variant="solid" />

      <section
        id="education"
        ref={educationRef}
        className="py-24 bg-white overflow-hidden relative border-t border-slate-50 pt-32"
      >
        {/* Subtle background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] border border-brand-500 rounded-full" />
          <div className="absolute top-3/4 right-1/4 w-[300px] h-[300px] border border-brand-500 rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 text-[10px] font-black text-brand-500 uppercase tracking-[0.4em] mb-3"
            >
              <span className="w-5 h-px bg-brand-400 block" />
              Academic Journey
              <span className="w-5 h-px bg-brand-400 block" />
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl sm:text-2xl md:text-4xl font-black text-brand-950 mb-3 tracking-normal"
            >
              Educational Milestones
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-24 h-1 bg-brand-500 mx-auto rounded-full"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 max-w-xl mx-auto text-[14px] text-slate-500 leading-relaxed"
            >
              A chronicle of academic excellence spanning national and international certifications in pain medicine and anaesthesiology.
            </motion.p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Central Line */}
            <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-[2px] bg-slate-100 md:-translate-x-1/2 overflow-hidden">
              <motion.div
                style={{ scaleY, originY: 0 }}
                className="absolute inset-0 bg-brand-500 shadow-[0_0_15px_rgba(15,82,186,0.5)]"
              />
            </div>

            <div className="space-y-12 md:space-y-16">
              {EDUCATION_ITEMS.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.05 }}
                  className="group relative flex flex-col md:grid md:grid-cols-[1fr_80px_1fr] items-center"
                >
                  {/* Content Side */}
                  <div className={cn(
                    'w-full transition-all duration-500 ease-out mb-6 md:mb-0 relative',
                    index % 2 === 0 ? 'order-1 md:pr-14 text-left md:text-right pl-14 md:pl-0' : 'order-1 md:order-3 md:pl-14 text-left pl-14'
                  )}>
                    {/* Horizontal Connector Line for Content Card */}
                    <div className={cn(
                      'hidden md:block absolute top-[28px] h-px bg-brand-500/20 group-hover:bg-brand-500/50 transition-colors duration-500',
                      index % 2 === 0 ? 'right-0 w-14' : 'left-0 w-14'
                    )} />

                    <Card className="border md:border-brand-500/50 border-brand-500/25 shadow-[0_10px_35px_rgba(0,0,0,0.02)] group-hover:shadow-[0_20px_50px_rgba(15,82,186,0.12)] transition-all duration-700 rounded-2xl overflow-hidden bg-white relative ring-1 ring-slate-100/10 hover:-translate-y-1">
                      {/* Accent Pillar */}
                      <div className={`absolute top-0 bottom-0 w-1 bg-brand-500 transform transition-transform duration-500 ${index % 2 === 0 ? 'right-0 translate-x-1 group-hover:translate-x-0' : 'left-0 -translate-x-1 group-hover:translate-x-0'}`} />

                      <CardContent className="p-5 sm:p-6 lg:p-7 relative">
                        {/* Mobile Year Label - Moved inside card to fix overlap */}
                        <div className="md:hidden mb-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 border border-brand-200 text-brand-700 text-[10px] font-black rounded-lg shadow-sm">
                            <Calendar className="size-3 text-brand-500" />
                            {item.year}
                          </span>
                        </div>

                        <div className={cn('flex flex-col gap-2', index % 2 === 0 ? 'items-start md:items-end' : 'items-start')}>
                          <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-brand-500 mb-1 px-2 py-0.5 bg-brand-50 rounded-md">
                            Milestone {index + 1}
                          </span>
                          <h2 className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-br from-brand-950 to-brand-700 bg-clip-text text-transparent leading-tight group-hover:from-brand-600 group-hover:to-brand-800 transition-all duration-500 tracking-normal">
                            {item.title}
                          </h2>
                          <div className={cn('flex items-center gap-2 mt-1 mb-3', index % 2 === 0 ? 'flex-row-reverse' : 'flex-row')}>
                            <div className="h-[1.5px] w-6 bg-brand-500/20 group-hover:w-10 transition-all duration-700" />
                            <span className="text-[10px] md:text-[11px] font-bold text-brand-600 uppercase tracking-widest leading-none">
                              {item.institution}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Line & Beacon Node */}
                  <div className="absolute left-[20px] md:static order-2 flex justify-center h-full group">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-8 h-8 bg-brand-500/10 rounded-full scale-125 group-hover:scale-150 transition-all duration-700" />
                      <div className="w-4 h-4 rounded-full bg-brand-500 border-[3px] border-white shadow-[0_0_15px_rgba(15,82,186,0.4)] z-30 group-hover:scale-125 transition-transform" />
                    </div>
                  </div>

                  {/* Year Pill Side */}
                  <div className={cn(
                    'hidden md:flex h-full items-center relative transition-all duration-700',
                    index % 2 === 0 ? 'order-3 pl-16' : 'order-2 md:order-1 pr-16 justify-end'
                  )}>
                    {/* Horizontal Connector Line for Year Side */}
                    <div className={cn(
                      'hidden md:block absolute top-[28px] h-px bg-brand-500/10 transition-colors duration-500',
                      index % 2 === 0 ? 'left-0 w-16' : 'right-0 w-16'
                    )} />

                    <div className={cn(
                      'absolute top-1/2 left-1/2 opacity-100 pointer-events-none -translate-y-1/2 transition-transform duration-700',
                      (item.animation === 'Medical supplies.json' || item.animation === 'Medical App.json' || item.animation === 'Doctor.json' || item.animation === 'Heartbeat Lottie Animation.json') ? 'w-80 h-80' : (item.animation === 'online doctor.json') ? 'w-48 h-48' : 'w-64 h-64',
                      item.animation === 'Doctor.json'
                        ? 'translate-x-[15%]'
                        : item.animation === 'online doctor.json'
                          ? (index % 2 === 0 ? 'translate-x-[50%]' : '-translate-x-[155%]')
                          : item.animation === 'Medical App.json'
                            ? 'translate-x-[5%]'
                            : item.animation === 'Medical supplies.json'
                              ? (index % 2 === 0 ? 'translate-x-[60%]' : '-translate-x-[95%]')
                              : item.animation === 'health care concept.json'
                                ? (index % 2 === 0 ? 'translate-x-[70%]' : '-translate-x-[115%]')
                                : item.animation === 'Heartbeat Lottie Animation.json'
                                  ? (index % 2 === 0 ? 'translate-x-[-10%]' : '-translate-x-[90%]')
                                  : item.animation === 'Prescription docAppoint.json'
                                    ? (index % 2 === 0 ? 'translate-x-[15%]' : '-translate-x-[105%]')
                                    : item.animation === 'Medical Shield.json'
                                      ? (index % 2 === 0 ? 'translate-x-[15%]' : '-translate-x-[100%]')
                                      : (index % 2 === 0 ? 'translate-x-[15%]' : '-translate-x-[140%]')
                    )}>
                      <DotLottieReact
                        src={`/animations/${item.animation}`}
                        loop
                        autoplay
                        className="w-full h-full"
                      />
                    </div>

                    <div className="relative z-10">
                      <div className="flex flex-col items-center group/year gap-3">
                        <div className="h-8 w-[2px] bg-gradient-to-b from-transparent to-brand-500 group-hover:h-12 transition-all duration-700 opacity-40 group-hover:opacity-100" />
                        <div className="relative px-7 py-2.5 bg-white border-[3px] border-brand-600 text-brand-700 font-heading text-base font-black rounded-2xl shadow-xl shadow-brand-600/5 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-[0_20px_40px_rgba(15,82,186,0.25)] transition-all duration-500 transform group-hover:scale-105 cursor-default flex items-center gap-2">
                          <span className="relative z-10">{item.year}</span>
                          <Activity className="w-4 h-4 text-brand-400 group-hover:text-white/50 transition-colors" />
                        </div>
                        <div className="h-8 w-[2px] bg-gradient-to-t from-transparent to-brand-600 group-hover:h-12 transition-all duration-700 opacity-40 group-hover:opacity-100" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center overflow-visible mt-20"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <section id="engagements" className="relative overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-slate-100/90 via-slate-50 to-white py-12 sm:py-20 rounded-3xl">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(15, 82, 186, 0.08), transparent), radial-gradient(circle at 100% 50%, rgba(255, 255, 153, 0.12), transparent 45%)',
                }}
                aria-hidden
              />

              <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-12 flex flex-col justify-between items-start gap-4 lg:flex-row lg:items-center"
                >
                  <div className="max-w-2xl">
                    <span className="mb-2 inline-flex items-center gap-2 font-heading text-[10px] font-bold uppercase tracking-[0.35em] text-brand-500">
                      <Target className="size-3 text-brand-400" strokeWidth={2.5} aria-hidden />
                      Scholastic & Clinical Milestones
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl lg:text-4xl font-black tracking-tight text-brand-950 leading-tight">
                      Academic <span className="text-brand-600">Highlights</span>
                    </h2>
                    <p className="mt-4 max-w-xl text-md leading-relaxed text-slate-500 font-medium">
                      A chronological record of conference presentations, international workshops, and distinguished medical society memberships.
                    </p>
                  </div>

                  <div className="relative flex items-center gap-8 lg:gap-10">
                    <div className="hidden lg:block h-20 w-px bg-slate-200" />
                    <div className="flex flex-col items-end text-right">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 leading-none">Scholastic Range</span>
                      <span className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black tabular-nums tracking-tighter text-brand-600 mt-2">2018 — 2025</span>
                    </div>
                  </div>
                </motion.div>

                <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {ENGAGEMENT_BLOCKS.map((block, i) => (
                    <AcademicCard 
                      key={block.year} 
                      block={block} 
                      index={i} 
                      isFeature={i === 0} 
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
  );
}
