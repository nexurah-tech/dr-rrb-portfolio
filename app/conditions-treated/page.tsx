'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRunning, faChair, faRibbon, faHandSparkles, faBrain, faNotesMedical, 
  faFire, faHandHoldingMedical, faShoePrints, faSnowflake, faSocks, faBone,
  faDumbbell, faBedPulse, faUserInjured, faDisease, faWeightHanging, faBolt,
  faXRay, faWheelchair, faHandFist, faHandPointer, faHeartPulse, faSyringe,
  faPlus, faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import conditionsDataParams from '@/lib/data/conditions.json';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

// Type definition for our raw JSON data
type RawCondition = {
  title: string;
  paragraphs: string[];
};

type MappedCondition = {
  title: string;
  paragraphs: string[];
  Icon: IconDefinition;
  slug: string;
};

const rawConditions: RawCondition[] = conditionsDataParams;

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

export default function ConditionsTreatedPage() {
  // Group formatting roughly if needed, otherwise just list them beautifully
  const conditions: MappedCondition[] = rawConditions.map(c => {
    const cleanTitle = cleanText(c.title);
    return {
      title: cleanTitle,
      paragraphs: c.paragraphs.map(cleanText),
      Icon: getConditionIcon(cleanTitle),
      slug: slugify(cleanTitle)
    };
  });

  return (
    <main className="min-h-screen bg-slate-50 font-jakarta">
      {/* Reusing existing Navbar */}
      <Navbar variant="solid" />

      {/* Hero Section */}
      <section className="relative bg-[#0a2850] pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute inset-0 z-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#0F52BA] rounded-full blur-[100px] opacity-40"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-black text-[#FFFF99] uppercase tracking-[0.4em] mb-4">
              <span className="w-5 h-px bg-[#FFFF99] block" />
              Specialized Care
              <span className="w-5 h-px bg-[#FFFF99] block" />
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              Conditions We <span className="text-[#FFFF99]">Treat</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/80 font-medium leading-relaxed">
              Comprehensive diagnosis and advanced interventional pain management for a wide spectrum of orthopaedic, neuro, and muscular conditions. Explore our expertise below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {conditions.map((condition, idx) => (
              <motion.div
                key={condition.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Link
                  href={`/conditions-treated/${condition.slug}`}
                  className="group relative w-full text-left bg-white rounded-2xl p-5 border-2 border-slate-100 hover:border-[#0F52BA]/30 hover:shadow-[0_20px_50px_rgba(15,82,186,0.08)] transition-all duration-300 flex flex-col h-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-[#0F52BA] group-hover:bg-[#0F52BA] group-hover:text-white transition-colors duration-300 mb-3">
                    <FontAwesomeIcon icon={condition.Icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0F52BA] transition-colors mb-1.5">
                    {condition.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 mt-auto">
                    {condition.paragraphs.find(p => p.length > 30) || "Learn more about symptoms, causes, and treatments for this condition."}
                  </p>
                  
                  <div className="absolute right-5 top-5 w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#FFFF99] group-hover:text-[#0a2850] transition-colors duration-300">
                    <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
