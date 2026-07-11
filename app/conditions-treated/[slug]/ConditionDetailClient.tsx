'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRunning, faChair, faRibbon, faHandSparkles, faBrain, faNotesMedical, 
  faFire, faHandHoldingMedical, faShoePrints, faSnowflake, faSocks, faBone,
  faDumbbell, faBedPulse, faUserInjured, faDisease, faWeightHanging, faBolt,
  faXRay, faWheelchair, faHandFist, faHandPointer, faHeartPulse, faSyringe,
  faExclamationTriangle, faArrowRight, faChevronLeft, faStethoscope, faKitMedical, faCircleCheck, faUserDoctor
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import Link from 'next/link';
import Image from 'next/image';
import { cn, slugify } from '@/lib/utils';

// Type definition for our raw JSON data
export type RawCondition = {
  title: string;
  heroTitle?: string;
  heroSubtitle?: string;
  paragraphs: string[];
};

type MappedCondition = {
  title: string;
  paragraphs: string[];
  Icon: IconDefinition;
};

// Helper to clean up those mojibake artifacts from parsing the Word docs
function cleanText(text: string) {
  return text
    .replace(/\?o/g, '"')
    .replace(/\?\?/g, '"')
    .replace(/\?T/g, "'")
    .replace(/\?"/g, "-")
    .replace(/dY`%/g, '• ')
    .replace(/\uFFFD/g, ''); // strip any raw replacement character
}

function getConditionIcon(title: string) {
  const t = title.toUpperCase().trim();
  switch (t) {
    case 'ACL LIGAMENT INJURY': return faRunning;
    case 'BUTTOCK PAIN': return faChair;
    case 'CANCER PAIN': return faRibbon;
    case 'CARPAL TUNNEL SYNDROME': return faHandSparkles;
    case 'CERVICAL RADICULOPATHY': return faBrain;
    case 'CHRONIC PANCREATITIS': return faNotesMedical;
    case 'CRPS': return faFire;
    case 'DE QUERVAIN\'S TENOSYNOVITIS':
    case 'DEQUERVIAN TENOSYNOVITIS': return faHandHoldingMedical;
    case 'FOOT PAIN PLANTAR FASCIITIS':
    case 'FOOT PAIN PLANTAR FASCITIS': return faShoePrints;
    case 'FROZEN SHOULDER': return faSnowflake;
    case 'HEEL PAIN': return faSocks;
    case 'KNEE OA': return faBone;
    case 'LOW BACK PAIN MYOFASCIAL PAIN': return faDumbbell;
    case 'LOW BACK PAIN': return faBedPulse;
    case 'NECK PAIN': return faUserInjured;
    case 'POST HERPETIC NEURALGIA': return faDisease;
    case 'ROTATOR CUFF TEAR': return faWeightHanging;
    case 'SCIATICA': return faBolt;
    case 'SHOULDER JOINT ARTHRITIS': return faXRay;
    case 'TAIL BONE PAIN': return faWheelchair;
    case 'TENNIS ELBOW': return faHandFist;
    case 'TRIGGER FINGER':
    case 'TRIGGERFINGER': return faHandPointer;
    case 'VASCULAR PAIN': return faHeartPulse;
    default: return faSyringe;
  }
}

export default function ConditionDetailClient({ condition }: { condition: RawCondition }) {
  const cleanTitle = cleanText(condition.title);
  const cleanHeroTitle = condition.heroTitle ? cleanText(condition.heroTitle) : cleanTitle;
  const cleanHeroSubtitle = condition.heroSubtitle ? cleanText(condition.heroSubtitle) : "Advanced interventional care and non-surgical recovery pathways at our specialized pain management centre.";

  const mappedCondition: MappedCondition = {
    title: cleanTitle,
    paragraphs: condition.paragraphs.map(cleanText),
    Icon: getConditionIcon(cleanTitle)
  };

  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Grouping logic for more structured layout
  const sections: { title: string; id: string; items: string[]; icon?: IconDefinition }[] = [];
  
  const paragraphs = mappedCondition.paragraphs.filter(p => p.trim().length > 0);

  paragraphs.forEach((para, idx) => {
    const isHeader = para.length < 70 && !para.includes('•') && (
      para.endsWith(':') ||
      para.toLowerCase().includes('what is') || 
      para.toLowerCase().includes('treatment') || 
      para.toLowerCase().includes('symptoms') || 
      para.toLowerCase().includes('causes') || 
      para.toLowerCase().includes('why') ||
      para.toLowerCase().includes('role of') ||
      para.toLowerCase().includes('benefits') ||
      para.toLowerCase().includes('why choose')
    );

    if (idx === 0) {
      sections.push({ title: "Overview", id: "section-overview", items: [para], icon: faStethoscope });
    } else if (isHeader) {
      let icon = faKitMedical;
      if (para.toLowerCase().includes('symptom')) icon = faStethoscope;
      if (para.toLowerCase().includes('treatment') || para.toLowerCase().includes('prp') || para.toLowerCase().includes('injection')) icon = faKitMedical;
      if (para.toLowerCase().includes('benefit') || para.toLowerCase().includes('advantage')) icon = faCircleCheck;
      if (para.toLowerCase().includes('why') || para.toLowerCase().includes('role') || para.toLowerCase().includes('cause')) icon = faHandHoldingMedical;
      
      const cleanTitleStr = para.replace(/:$/, '');
      const sectionId = `section-${slugify(cleanTitleStr)}`;
      sections.push({ title: cleanTitleStr, id: sectionId, items: [], icon });
    } else if (sections.length > 0) {
      sections[sections.length - 1].items.push(para);
    } else {
      sections.push({ title: "Details", id: "section-details", items: [para], icon: faKitMedical });
    }
  });

  const filteredSections = sections.filter((sec, i) => {
    if (i === 0) return true;
    return sec.items.length > 0;
  });

  // IntersectionObserver to set active section and progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // trigger when section is in viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sectionElements = document.querySelectorAll('.content-section');
    sectionElements.forEach((el) => observer.observe(el));

    // Initialize active section
    if (sectionElements.length > 0 && !activeSection) {
      setActiveSection(sectionElements[0].id);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionElements.forEach((el) => observer.unobserve(el));
    };
  }, [condition]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 120; // Account for sticky navbar & mobile nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-jakarta relative">
      <Navbar variant="solid" />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-slate-100/50 z-50">
        <div 
          className="h-full bg-gradient-to-r from-[#0F52BA] to-blue-400 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Modern Premium Hero */}
      <section className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-[#0a2850]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0F52BA] rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-blue-400 rounded-full blur-[60px] opacity-10 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/conditions-treated"
              className="inline-flex items-center gap-2 text-[#FFFF99]/80 hover:text-[#FFFF99] transition-all mb-4 text-[10px] font-black uppercase tracking-[0.3em] group"
            >
              <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:-translate-x-1 transition-all">
                <FontAwesomeIcon icon={faChevronLeft} className="w-2 h-2" />
              </div>
              Back to Specialties
            </Link>
          </motion.div>
          
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] mb-3">
                  {cleanHeroTitle}
                </h1>
                <div className="h-1 w-16 bg-gradient-to-r from-[#FFFF99] to-transparent rounded-full mb-4"></div>
                <p className="max-w-2xl text-sm sm:text-base text-blue-100/70 font-medium leading-relaxed">
                  {cleanHeroSubtitle}
                </p>
              </motion.div>
            </div>
            
            <div className="lg:col-span-4 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative group"
              >
                <div className="relative aspect-square w-36 h-36 ml-auto rounded-[2rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-md flex items-center justify-center">
                  <FontAwesomeIcon icon={mappedCondition.Icon} className="w-16 h-16 text-[#FFFF99] drop-shadow-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="relative z-20 -mt-4 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mobile Sticky Section Navigation */}
          <div className="lg:hidden sticky top-[64px] z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 overflow-x-auto scrollbar-none py-3 -mx-4 px-4 flex gap-2 whitespace-nowrap shadow-sm mb-6">
            {filteredSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={cn(
                  "px-3.5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-1.5",
                  activeSection === section.id
                    ? "bg-[#0F52BA] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                <FontAwesomeIcon icon={section.icon || faKitMedical} className="w-3 h-3" />
                {section.title}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-6">
              {filteredSections.map((section, sIdx) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="content-section bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(15,82,186,0.03)] transition-all duration-500 scroll-mt-24"
                >
                  <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 flex items-center justify-center text-[#0F52BA] shadow-sm">
                      <FontAwesomeIcon icon={section.icon || faKitMedical} className="w-4 h-4" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0a2850] tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-4">
                    {section.items.map((text, tIdx) => {
                      let cleanTextStr = text;

                      // Special Callout Block (Guidelines: 👉)
                      if (cleanTextStr.includes('👉')) {
                        cleanTextStr = cleanTextStr.replace(/👉\s*/g, '');
                        return (
                          <div 
                            key={tIdx} 
                            className="my-5 p-5 bg-gradient-to-r from-blue-50/80 to-indigo-50/30 border-l-4 border-[#0F52BA] rounded-r-2xl shadow-[0_4px_20px_rgba(15,82,186,0.02)] flex gap-4 items-start"
                          >
                            <div className="w-8 h-8 rounded-lg bg-blue-100/80 flex items-center justify-center text-[#0F52BA] shrink-0 mt-0.5 shadow-sm">
                              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-black uppercase tracking-wider text-[#0F52BA] mb-0.5">Special Guideline</p>
                              <p className="text-sm sm:text-base leading-relaxed text-[#0a2850]/90 font-medium">{cleanTextStr}</p>
                            </div>
                          </div>
                        );
                      }

                      // Special Warning Block (Warnings: ⚠️)
                      if (cleanTextStr.includes('⚠️')) {
                        cleanTextStr = cleanTextStr.replace(/⚠️\s*/g, '');
                        return (
                          <div 
                            key={tIdx} 
                            className="my-5 p-5 bg-gradient-to-r from-amber-50/80 to-yellow-50/30 border-l-4 border-amber-500 rounded-r-2xl shadow-[0_4px_20px_rgba(245,158,11,0.02)] flex gap-4 items-start"
                          >
                            <div className="w-8 h-8 rounded-lg bg-amber-100/80 flex items-center justify-center text-amber-600 shrink-0 mt-0.5 shadow-sm">
                              <FontAwesomeIcon icon={faExclamationTriangle} className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-black uppercase tracking-wider text-amber-700 mb-0.5">Important Warning</p>
                              <p className="text-sm sm:text-base leading-relaxed text-amber-950/90 font-semibold">{cleanTextStr}</p>
                            </div>
                          </div>
                        );
                      }

                      // Bullet Item Styling
                      const isBullet = cleanTextStr.startsWith('•') || cleanTextStr.startsWith('-');
                      if (isBullet) {
                        return (
                          <div 
                            key={tIdx} 
                            className="flex gap-3 text-sm sm:text-base text-slate-600 bg-slate-50/60 hover:bg-blue-50/20 border border-slate-100/80 hover:border-blue-100/50 p-4 rounded-xl transition-all duration-300 group"
                          >
                            <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0F52BA] shrink-0 mt-0.5 group-hover:bg-[#0F52BA] group-hover:text-white transition-colors duration-300">
                              <FontAwesomeIcon icon={faCircleCheck} className="w-2.5 h-2.5" />
                            </div>
                            <span className="leading-relaxed font-medium text-slate-700">{cleanTextStr.replace(/^[•-]\s*/, '')}</span>
                          </div>
                        );
                      }

                      // Normal Paragraph Styling
                      return (
                        <p 
                          key={tIdx} 
                          className={cn(
                            "text-sm sm:text-base leading-relaxed text-slate-600 font-medium",
                            sIdx === 0 && tIdx === 0 ? "text-base sm:text-lg font-bold text-[#0a2850] bg-slate-50/50 border border-slate-100 p-4 rounded-2xl leading-relaxed italic mb-4" : ""
                          )}
                        >
                          {cleanTextStr}
                        </p>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Sticky Sidebar with CTA & Info */}
            <div className="lg:col-span-4 space-y-6 sticky top-24">
              
              {/* Book Appointment Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#0a2850] border-t-4 border-[#FFFF99] rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group"
              >
                <div className="absolute inset-0 z-0">
                  <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-[#0F52BA] rounded-full blur-[50px] opacity-35"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-5 border border-white/20">
                    <FontAwesomeIcon icon={faUserDoctor} className="w-4 h-4 text-[#FFFF99]" />
                  </div>
                  <h3 className="text-lg font-black mb-2 leading-tight">Expert Care for {mappedCondition.title}</h3>
                  <p className="text-blue-100/85 mb-6 text-xs font-semibold leading-relaxed">
                    Personalized diagnosis and advanced non-surgical treatment plans tailored to your recovery.
                  </p>
                  <Link 
                    href="/appointments" 
                    className="block w-full text-center px-4 py-3.5 rounded-xl bg-[#FFFF99] text-[#0a2850] text-[10px] font-black uppercase tracking-widest hover:bg-white hover:shadow-[0_8px_20px_rgba(255,255,153,0.2)] transition-all duration-300"
                  >
                    Book Consultation
                  </Link>
                </div>
              </motion.div>

              {/* Trust Signals */}
              <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0a2850] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="w-2 h-2 rounded-full bg-[#0F52BA]"></span>
                  Clinical Focus
                </h4>
                <ul className="space-y-4">
                  {[
                    { title: "Precision Diagnosis", desc: "Targeted ultrasound assessment." },
                    { title: "Non-Surgical Focus", desc: "Regenerative interventional care." },
                    { title: "Integrated Recovery", desc: "Evidence-based rehab protocols." },
                    { title: "Certified Specialist", desc: "DABRM & FIPP dual board credentials." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#0F52BA] shrink-0">
                        <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-[#0a2850] leading-tight mb-0.5">{item.title}</p>
                        <p className="text-[11px] text-slate-500 leading-normal font-medium">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer Quote / Final CTA */}
      <section className="pb-24 pt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-1 bg-slate-200 mx-auto mb-12"></div>
          <p className="text-2xl sm:text-3xl font-black text-[#0a2850] leading-tight mb-8">
            &quot;Early intervention is the key to preventing chronic pain and restoring mobility.&quot;
          </p>

          <div className="flex items-center justify-center gap-6">
            <div className="h-14 w-auto flex items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100 shadow-sm relative overflow-hidden">
               <Image 
                 src="/assets/Dr.RRB Logo.png" 
                 alt="Dr. RRB Logo" 
                 width={100}
                 height={40}
                 className="h-10 w-auto object-contain brightness-0 will-change-[filter] [filter:brightness(0)_invert(20%)_sepia(90%)_saturate(3147%)_hue-rotate(209deg)_brightness(91%)_contrast(106%)] [-webkit-filter:brightness(0)_invert(20%)_sepia(90%)_saturate(3147%)_hue-rotate(209deg)_brightness(91%)_contrast(106%)]" 
               />
            </div>

            <div className="text-left border-l border-slate-200 pl-6">
              <p className="text-sm font-black text-[#0a2850]">Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Pain Management Specialist</p>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
