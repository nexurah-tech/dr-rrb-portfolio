'use client';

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


// Type definition for our raw JSON data
export type RawCondition = {
  title: string;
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
    case 'DEQUERVIAN TENOSYNOVITIS': return faHandHoldingMedical;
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
    case 'TRIGGERFINGER': return faHandPointer;
    case 'VASCULAR PAIN': return faHeartPulse;
    default: return faSyringe;
  }
}

export default function ConditionDetailClient({ condition }: { condition: RawCondition }) {
  const cleanTitle = cleanText(condition.title);
  const mappedCondition: MappedCondition = {
    title: cleanTitle,
    paragraphs: condition.paragraphs.map(cleanText),
    Icon: getConditionIcon(cleanTitle)
  };

  // Grouping logic for more structured layout
  const sections: { title: string; items: string[]; icon?: IconDefinition }[] = [];
  
  // Clean up and filter out any completely empty strings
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
      sections.push({ title: "Overview", items: [para], icon: faStethoscope });
    } else if (isHeader) {
      let icon = faKitMedical;
      if (para.toLowerCase().includes('symptom')) icon = faStethoscope;
      if (para.toLowerCase().includes('treatment')) icon = faKitMedical;
      if (para.toLowerCase().includes('benefit')) icon = faCircleCheck;
      if (para.toLowerCase().includes('why') || para.toLowerCase().includes('role')) icon = faHandHoldingMedical;
      
      sections.push({ title: para.replace(/:$/, ''), items: [], icon });
    } else if (sections.length > 0) {
      sections[sections.length - 1].items.push(para);
    } else {
      // Fallback for paragraphs before any header (besides overview)
      sections.push({ title: "Details", items: [para], icon: faKitMedical });
    }
  });

  // POST-PROCESS: Merge empty headers or headers that are just "labels" for the next content
  const filteredSections = sections.filter((sec, i) => {
    // Keep Overview always
    if (i === 0) return true;
    // Remove if empty
    return sec.items.length > 0;
  });


  return (
    <main className="min-h-screen bg-[#F8FAFC] font-jakarta">
      <Navbar variant="solid" />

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
                  {mappedCondition.title}
                </h1>
                <div className="h-1 w-16 bg-gradient-to-r from-[#FFFF99] to-transparent rounded-full mb-4"></div>
                <p className="max-w-2xl text-sm sm:text-base text-blue-100/70 font-medium leading-relaxed italic">
                  Advanced interventional care and non-surgical recovery pathways at our specialized pain management centre.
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



      <section className="relative z-20 -mt-4 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-5">
            
            {/* Left Column: Detailed Info Sections */}
            <div className="lg:col-span-8 space-y-5">
              {filteredSections.map((section, sIdx) => (

                <motion.div
                  key={`${section.title}-${sIdx}`}

                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: sIdx * 0.1 }}
                  className="bg-white rounded-2xl border border-slate-200/60 p-5 sm:p-8 shadow-[0_5px_20px_rgba(0,0,0,0.015)] hover:shadow-[0_10px_30px_rgba(15,82,186,0.04)] transition-all duration-500"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#0F52BA]">
                      <FontAwesomeIcon icon={section.icon || faKitMedical} className="w-3.5 h-3.5" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0a2850] tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-3">
                    {section.items.map((text, tIdx) => {
                      let cleanTextStr = text;
                      let PrefixIcon: IconDefinition | null = null;
                      let iconColor = "";

                      if (cleanTextStr.includes('⚠️')) {
                        PrefixIcon = faExclamationTriangle;
                        iconColor = "text-amber-500";
                        cleanTextStr = cleanTextStr.replace(/⚠️\s*/g, '');
                      } else if (cleanTextStr.includes('👉')) {
                        PrefixIcon = faArrowRight;
                        iconColor = "text-[#0F52BA]";
                        cleanTextStr = cleanTextStr.replace(/👉\s*/g, '');
                      }

                      const isBullet = cleanTextStr.startsWith('•') || cleanTextStr.startsWith('-');
                      
                      if (isBullet) {
                        return (
                          <div key={tIdx} className="flex gap-3 text-sm sm:text-base text-slate-600 bg-slate-50/50 p-2.5 rounded-lg border border-transparent hover:border-blue-100 hover:bg-white transition-all group">
                            <div className="w-1 h-1 rounded-full bg-[#0F52BA] mt-1.5 shrink-0"></div>
                            <span className="leading-relaxed">{cleanTextStr.replace(/^[•-]\s*/, '')}</span>
                          </div>
                        );
                      }

                      return (
                        <div key={tIdx} className={`flex ${PrefixIcon ? 'gap-3' : ''}`}>
                          {PrefixIcon && (
                            <div className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`}>
                              <FontAwesomeIcon icon={PrefixIcon} className="w-full h-full" />
                            </div>
                          )}
                          <p className={`flex-1 text-sm sm:text-base leading-relaxed text-slate-600 ${sIdx === 0 && tIdx === 0 ? 'text-lg font-medium text-[#0a2850]/80' : ''}`}>
                            {cleanTextStr}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Sticky Sidebar with CTA & Info */}
            <div className="lg:col-span-4 space-y-5">
              <div className="sticky top-20 space-y-5">
                
                {/* Book Appointment Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-[#0F52BA] rounded-2xl p-5 sm:p-7 text-white shadow-lg overflow-hidden relative group"
                >
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center mb-5 border border-white/20">
                      <FontAwesomeIcon icon={faUserDoctor} className="w-4 h-4 text-[#FFFF99]" />
                    </div>
                    <h3 className="text-xl font-black mb-2 leading-tight">Expert Care for {mappedCondition.title}</h3>
                    <p className="text-blue-100/90 mb-5 text-sm font-medium leading-relaxed">
                      Personalized diagnosis and advanced non-surgical treatment plans tailored to your recovery.
                    </p>
                    <Link 
                      href="/appointments" 
                      className="block w-full text-center px-4 py-3 rounded-lg bg-[#FFFF99] text-[#0a2850] text-[11px] font-black uppercase tracking-widest hover:bg-white transition-all duration-300"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </motion.div>

                {/* Info Card */}
                <div className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-sm">
                  <h4 className="text-base font-black text-[#0a2850] mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0F52BA]"></span>
                    Why Choose Us?
                  </h4>
                  <ul className="space-y-3">
                    {[
                      { title: "Precision Diagnosis", desc: "Expert assessment." },
                      { title: "Non-Surgical Focus", desc: "Advanced care." },
                      { title: "Integrated Recovery", desc: "Rehab approach." },
                      { title: "Personalized Care", desc: "Tailored plans." }
                    ].map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3 text-[#0F52BA] mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-[#0a2850] leading-tight mb-0.5">{item.title}</p>
                          <p className="text-[12px] text-slate-500 leading-tight">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* Footer Quote / Final CTA */}
      <section className="pb-24 pt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-1 w-1 bg-slate-200 mx-auto mb-12"></div>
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
