'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRunning, faChair, faRibbon, faHandSparkles, faBrain, faNotesMedical, 
  faFire, faHandHoldingMedical, faShoePrints, faSnowflake, faSocks, faBone,
  faDumbbell, faBedPulse, faUserInjured, faDisease, faWeightHanging, faBolt,
  faXRay, faWheelchair, faHandFist, faHandPointer, faHeartPulse, faSyringe,
  faArrowRight, faSearch, faSlidersH
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import conditionsDataParams from '@/lib/data/conditions.json';
import Link from 'next/link';
import { cn, slugify } from '@/lib/utils';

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
  category: string;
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

function getConditionIcon(title: string): IconDefinition {
  const t = title.toUpperCase().trim();
  switch (t) {
    case 'ACL LIGAMENT INJURY': return faRunning;
    case 'BUTTOCK PAIN': return faChair;
    case 'CANCER PAIN': return faRibbon;
    case 'CARPAL TUNNEL SYNDROME': return faHandSparkles;
    case 'CERVICAL RADICULOPATHY': return faBrain;
    case 'CHRONIC PANCREATITIS': return faNotesMedical;
    case 'CRPS': return faFire;
    case "DE QUERVAIN'S TENOSYNOVITIS":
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

// Map condition titles to clinical categories for filtering
function getConditionCategory(title: string): string {
  const t = title.toUpperCase().trim();
  if (t.includes('BACK') || t.includes('SCIATICA') || t.includes('TAIL BONE') || t.includes('BUTTOCK')) {
    return 'Spine & Lower Back';
  }
  if (t.includes('KNEE') || t.includes('ACL') || t.includes('FOOT') || t.includes('HEEL') || t.includes('PLANTAR')) {
    return 'Knee, Foot & Leg';
  }
  if (t.includes('SHOULDER') || t.includes('ELBOW') || t.includes('CARPAL') || t.includes('FINGER') || t.includes('QUERVAIN') || t.includes('DEQUERVIAN')) {
    return 'Shoulder, Arm & Hand';
  }
  if (t.includes('NECK') || t.includes('CERVICAL') || t.includes('BRAIN')) {
    return 'Neck & Head';
  }
  return 'Specialized & Chronic Pain';
}

export default function ConditionsTreatedPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const conditions: MappedCondition[] = rawConditions.map(c => {
    const cleanTitle = cleanText(c.title);
    return {
      title: cleanTitle,
      paragraphs: c.paragraphs.map(cleanText),
      Icon: getConditionIcon(cleanTitle),
      slug: slugify(cleanTitle),
      category: getConditionCategory(cleanTitle)
    };
  });

  const categories = ['All', 'Spine & Lower Back', 'Knee, Foot & Leg', 'Shoulder, Arm & Hand', 'Neck & Head', 'Specialized & Chronic Pain'];

  const filteredConditions = conditions.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.paragraphs.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-jakarta">
      {/* Navbar */}
      <Navbar variant="solid" />

      {/* Hero Section */}
      <section className="relative bg-[#0a2850] pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0F52BA] rounded-full blur-[120px] opacity-35 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-400 rounded-full blur-[90px] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-black text-[#FFFF99] uppercase tracking-[0.4em] mb-4">
              <span className="w-5 h-px bg-[#FFFF99] block" />
              Specialized Care Pathways
              <span className="w-5 h-px bg-[#FFFF99] block" />
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              Conditions We <span className="text-[#FFFF99]">Treat</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/75 font-semibold leading-relaxed">
              Comprehensive diagnosis and advanced non-surgical interventional pain management for a wide spectrum of orthopaedic, neurological, and muscular conditions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filtering Area */}
      <section className="relative z-30 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/60 p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-5">
            {/* Search Input */}
            <div className="relative">
              <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search for conditions, symptoms, or treatments (e.g., knee pain, Low Back, PRP)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0F52BA] focus:bg-white transition-all"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0">
              <div className="flex gap-2 shrink-0 py-1">
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-400 tracking-wider pr-2">
                  <FontAwesomeIcon icon={faSlidersH} className="w-3.5 h-3.5" />
                  <span>Filters:</span>
                </div>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                      selectedCategory === cat
                        ? "bg-[#0F52BA] border-[#0F52BA] text-white shadow-sm"
                        : "bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Active search indicator */}
          {(searchQuery || selectedCategory !== 'All') && (
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-500">
                Showing {filteredConditions.length} matching conditions
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="text-xs font-black text-[#0F52BA] uppercase tracking-wider hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}

          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredConditions.map((condition) => (
                <motion.div
                  key={condition.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={`/conditions-treated/${condition.slug}`}
                    className="group relative flex flex-col h-full bg-white rounded-3xl border border-slate-200/50 p-6 hover:shadow-[0_20px_50px_rgba(15,82,186,0.08)] hover:border-[#0F52BA]/20 transition-all duration-300 overflow-hidden"
                  >
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F52BA] to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Top Content Row */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-blue-50/50 flex items-center justify-center text-[#0F52BA] group-hover:bg-[#0F52BA] group-hover:text-white transition-all duration-300">
                        <FontAwesomeIcon icon={condition.Icon} className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-black uppercase text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full tracking-wider group-hover:bg-[#FFFF99]/15 group-hover:text-[#0a2850] transition-all">
                        {condition.category}
                      </span>
                    </div>

                    {/* Condition Title */}
                    <h3 className="text-base sm:text-lg font-black text-[#0a2850] mb-2 leading-tight group-hover:text-[#0F52BA] transition-colors">
                      {condition.title}
                    </h3>

                    {/* Subtext description */}
                    <p className="text-xs sm:text-sm text-slate-500 font-medium line-clamp-3 leading-relaxed mb-6">
                      {condition.paragraphs.find(p => p.length > 30 && !p.includes('•') && !p.startsWith('-')) || 
                       "Learn more about clinical diagnosis, symptoms, and non-surgical advanced treatments."}
                    </p>

                    {/* Action Footer */}
                    <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#0F52BA]">
                      <span>View Specialty</span>
                      <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-[#0F52BA] group-hover:bg-[#FFFF99] group-hover:text-[#0a2850] group-hover:translate-x-1 transition-all duration-300">
                        <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredConditions.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/50">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 text-slate-400">
                <FontAwesomeIcon icon={faSearch} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">No matching conditions found</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
                We couldn&apos;t find any conditions matching &quot;{searchQuery}&quot;. Please try search suggestions or clear filters.
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="px-5 py-2.5 rounded-xl bg-[#0a2850] text-[#FFFF99] text-xs font-bold uppercase tracking-wider shadow-sm hover:opacity-90 transition-opacity"
              >
                Clear Search &amp; Filters
              </button>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
