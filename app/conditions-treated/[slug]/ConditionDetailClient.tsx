'use client';

import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRunning, faChair, faRibbon, faHandSparkles, faBrain, faNotesMedical,
  faFire, faHandHoldingMedical, faShoePrints, faSnowflake, faSocks, faBone,
  faDumbbell, faBedPulse, faUserInjured, faDisease, faWeightHanging, faBolt,
  faXRay, faWheelchair, faHandFist, faHandPointer, faHeartPulse, faSyringe,
  faExclamationTriangle, faArrowRight, faChevronLeft, faChevronRight,
  faStethoscope, faKitMedical, faCircleCheck, faUserDoctor, faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import Link from 'next/link';
import Image from 'next/image';
import { cn, slugify } from '@/lib/utils';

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

type SectionType = 'overview' | 'symptoms' | 'treatment' | 'benefits' | 'why' | 'faq' | 'generic';

function cleanText(text: string) {
  return text
    .replace(/\?o/g, '"')
    .replace(/\?\?/g, '"')
    .replace(/\?T/g, "'")
    .replace(/\?"/g, '-')
    .replace(/dY`%/g, '• ')
    .replace(/\uFFFD/g, '');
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

function getSectionType(title: string): SectionType {
  const t = title.toLowerCase();
  if (t.includes('symptom') || t.includes('sign') || t.includes('see a specialist')) return 'symptoms';
  if (
    t.includes('treatment') || t.includes('therapy') || t.includes('prp') ||
    t.includes('injection') || t.includes('bmac') || t.includes('procedure') ||
    t.includes('non-surgical') || t.includes('stem cell') || t.includes('rehabilitation') ||
    t.includes('recovery')
  ) return 'treatment';
  if (t.includes('benefit') || t.includes('advantage')) return 'benefits';
  if (
    t.includes('why') || t.includes('choose') || t.includes('role') ||
    t.includes('trust') || t.includes('board') || t.includes('certified') ||
    t.includes('serving') || t.includes('location') || t.includes('when should')
  ) return 'why';
  if (t.includes('faq') || t.includes('frequently') || t.startsWith('q')) return 'faq';
  if (t === 'overview') return 'overview';
  return 'generic';
}

function getSectionIcon(title: string, type: SectionType): IconDefinition {
  if (type === 'symptoms') return faStethoscope;
  if (type === 'treatment') return faKitMedical;
  if (type === 'benefits') return faCircleCheck;
  if (type === 'why') return faUserDoctor;
  if (type === 'faq') return faBrain;
  if (type === 'overview') return faStethoscope;
  const t = title.toLowerCase();
  if (t.includes('cause')) return faHandHoldingMedical;
  return faKitMedical;
}

function getSectionEyebrow(type: SectionType, title: string): string {
  const t = title.toLowerCase();
  if (type === 'overview') return 'Condition overview';
  if (type === 'symptoms') return 'What to look for';
  if (type === 'treatment') {
    if (t.includes('prp')) return 'Regenerative therapy';
    if (t.includes('bmac') || t.includes('stem')) return 'Advanced therapy';
    if (t.includes('rehab') || t.includes('recovery')) return 'Recovery pathway';
    return 'Treatment approach';
  }
  if (type === 'benefits') return 'Outcomes';
  if (type === 'why') {
    if (t.includes('board') || t.includes('certified')) return 'Credentials';
    if (t.includes('serving') || t.includes('location')) return 'Accessibility';
    return 'Why us';
  }
  if (type === 'faq') return 'Common questions';
  return 'Details';
}

// ─── NAV ICON MAP ─────────────────────────────────────────────────────────────

function getNavIcon(type: SectionType): IconDefinition {
  if (type === 'overview') return faStethoscope;
  if (type === 'symptoms') return faUserInjured;
  if (type === 'treatment') return faKitMedical;
  if (type === 'benefits') return faCircleCheck;
  if (type === 'why') return faUserDoctor;
  if (type === 'faq') return faBrain;
  return faArrowRight;
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function ConditionDetailClient({ condition }: { condition: RawCondition }) {
  const cleanTitle = cleanText(condition.title);
  const cleanHeroTitle = condition.heroTitle ? cleanText(condition.heroTitle) : cleanTitle;
  const cleanHeroSubtitle = condition.heroSubtitle
    ? cleanText(condition.heroSubtitle)
    : 'Advanced interventional care and non-surgical recovery pathways at our specialised pain management centre.';

  const mappedCondition: MappedCondition = {
    title: cleanTitle,
    paragraphs: condition.paragraphs.map(cleanText),
    Icon: getConditionIcon(cleanTitle),
  };

  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // ─── SECTION PARSING ──────────────────────────────────────────────────────

  const sections: {
    title: string;
    id: string;
    items: string[];
    icon: IconDefinition;
    type: SectionType;
    eyebrow: string;
  }[] = [];

  const paragraphs = mappedCondition.paragraphs.filter((p) => p.trim().length > 0);

  paragraphs.forEach((para, idx) => {
    const isHeader =
      para.length < 80 &&
      !para.includes('•') &&
      (para.endsWith(':') ||
        /^(what|how|when|why|is |are |can |do |does |for |advanced|india|serving|trust|not all|symptoms|benefits|recovery|rehabilitation|frequently|q\d)/i.test(
          para
        ));

    if (idx === 0) {
      sections.push({
        title: 'Overview',
        id: 'section-overview',
        items: [para],
        icon: faStethoscope,
        type: 'overview',
        eyebrow: 'Condition overview',
      });
    } else if (isHeader) {
      const cleanTitleStr = para.replace(/:$/, '').trim();
      const sectionId = `section-${slugify(cleanTitleStr)}`;
      const type = getSectionType(cleanTitleStr);
      const icon = getSectionIcon(cleanTitleStr, type);
      const eyebrow = getSectionEyebrow(type, cleanTitleStr);
      sections.push({ title: cleanTitleStr, id: sectionId, items: [], icon, type, eyebrow });
    } else if (sections.length > 0) {
      sections[sections.length - 1].items.push(para);
    } else {
      sections.push({
        title: 'Details',
        id: 'section-details',
        items: [para],
        icon: faKitMedical,
        type: 'generic',
        eyebrow: 'Details',
      });
    }
  });

  const filteredSections = sections.filter((sec, i) => i === 0 || sec.items.length > 0);

  // ─── SCROLL + OBSERVER ────────────────────────────────────────────────────

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -60% 0px', threshold: 0 }
    );

    const els = document.querySelectorAll('.content-section');
    els.forEach((el) => observer.observe(el));
    if (els.length > 0 && !activeSection) setActiveSection(els[0].id);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      els.forEach((el) => observer.unobserve(el));
    };
  }, [condition]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      setMobileNavOpen(false);
    }
  };

  // ─── ITEM RENDERERS ───────────────────────────────────────────────────────

  function renderItem(text: string, key: number, type: SectionType) {
    let t = text;

    if (t.includes('👉')) {
      t = t.replace(/👉\s*/g, '');
      return (
        <div key={key} className="flex gap-3 items-start p-4 rounded-xl bg-blue-50 border border-blue-100 my-3">
          <div className="w-7 h-7 rounded-lg bg-[#0F52BA] flex items-center justify-center shrink-0 mt-0.5">
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#0F52BA] mb-1">Guideline</p>
            <p className="text-sm text-[#0a2850] font-semibold leading-relaxed">{t}</p>
          </div>
        </div>
      );
    }

    if (t.includes('⚠️')) {
      t = t.replace(/⚠️\s*/g, '');
      return (
        <div key={key} className="flex gap-3 items-start p-4 rounded-xl bg-amber-50 border border-amber-200 my-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0 mt-0.5">
            <FontAwesomeIcon icon={faExclamationTriangle} className="w-3 h-3 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-amber-700 mb-1">Warning</p>
            <p className="text-sm text-amber-900 font-semibold leading-relaxed">{t}</p>
          </div>
        </div>
      );
    }

    if (t.startsWith('✓')) {
      return (
        <div key={key} className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-0">
          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
            <FontAwesomeIcon icon={faCheckCircle} className="w-2.5 h-2.5 text-emerald-600" />
          </div>
          <span className="text-sm font-semibold text-slate-700 leading-snug">{t.replace(/^✓\s*/, '')}</span>
        </div>
      );
    }

    if (t.startsWith('•') || t.startsWith('-')) {
      const bt = t.replace(/^[•\-]\s*/, '');
      return (
        <div key={key} className="flex items-start gap-3 py-1.5 group/bullet">
          <div className="w-5 h-5 rounded-full border border-blue-200 bg-blue-50 flex items-center justify-center shrink-0 mt-1 group-hover/bullet:bg-[#0F52BA] group-hover/bullet:border-[#0F52BA] transition-all duration-200">
            <FontAwesomeIcon icon={faChevronRight} className="w-2 h-2 text-[#0F52BA] group-hover/bullet:text-white transition-colors duration-200" />
          </div>
          <span className="text-sm text-slate-700 font-medium leading-snug mt-0.5">{bt}</span>
        </div>
      );
    }

    // FAQ detection: starts with Q1:, Q2:, etc.
    if (/^Q\d+:/i.test(t)) {
      return (
        <p key={key} className="text-sm font-bold text-[#0a2850] leading-snug mt-4 mb-1">{t}</p>
      );
    }
    if (/^A:/i.test(t) || (type === 'faq' && !t.startsWith('Q'))) {
      return (
        <p key={key} className="text-sm text-slate-600 leading-relaxed font-normal mb-3">{t}</p>
      );
    }

    return (
      <p key={key} className="text-sm text-slate-600 leading-relaxed font-normal">{t}</p>
    );
  }

  // ─── SECTION RENDERERS ────────────────────────────────────────────────────

  function SectionHeader({ section }: { section: typeof filteredSections[0] }) {
    const isDark = section.type === 'treatment';
    return (
      <div className="flex items-center gap-3.5 mb-6">
        <div
          className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
            isDark ? 'bg-[#0a2850]' : 'bg-blue-50'
          )}
        >
          <FontAwesomeIcon
            icon={section.icon}
            className={cn('w-4 h-4', isDark ? 'text-[#FFFF99]' : 'text-[#0F52BA]')}
          />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-0.5">{section.eyebrow}</p>
          <h2 className="text-xl sm:text-2xl font-black text-[#0a2850] tracking-tight leading-tight">{section.title}</h2>
        </div>
      </div>
    );
  }

  function renderSection(section: typeof filteredSections[0], sIdx: number) {
    const { type, items, id } = section;
    const bullets = items.filter((i) => i.startsWith('•') || i.startsWith('-'));
    const nonBullets = items.filter(
      (i) => !i.startsWith('•') && !i.startsWith('-') && !i.includes('👉') && !i.includes('⚠️') && !i.startsWith('✓')
    );
    const specials = items.filter((i) => i.includes('👉') || i.includes('⚠️'));
    const trustItems = items.filter((i) => i.startsWith('✓'));

    // ── OVERVIEW ──────────────────────────────────────────────────────────
    if (type === 'overview') {
      return (
        <section key={id} id={id} className="content-section scroll-mt-24 pb-10">
          <SectionHeader section={section} />
          <div className="space-y-3">
            {items.map((text, i) => (
              <p
                key={i}
                className={cn(
                  'leading-relaxed',
                  i === 0
                    ? 'text-base sm:text-lg font-semibold text-[#0a2850]'
                    : 'text-sm text-slate-600 font-normal'
                )}
              >
                {text}
              </p>
            ))}
          </div>
        </section>
      );
    }

    // ── TREATMENT ─────────────────────────────────────────────────────────
    if (type === 'treatment') {
      return (
        <section
          key={id}
          id={id}
          className="content-section scroll-mt-24 border-t border-slate-100 pt-10 pb-10"
        >
          <SectionHeader section={section} />
          <div className="rounded-2xl bg-[#f8fafd] border border-slate-200 p-5 sm:p-7 space-y-4">
            {nonBullets.map((text, i) => (
              <p key={i} className="text-sm text-slate-600 leading-relaxed font-normal">{text}</p>
            ))}
            {bullets.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 pt-1">
                {bullets.map((text, i) => renderItem(text, i + 1000, type))}
              </div>
            )}
            {specials.map((text, i) => renderItem(text, i + 2000, type))}
          </div>
        </section>
      );
    }

    // ── FAQ ───────────────────────────────────────────────────────────────
    if (type === 'faq') {
      // Group into Q&A pairs
      const qaPairs: { q: string; a: string[] }[] = [];
      let current: { q: string; a: string[] } | null = null;
      items.forEach((item) => {
        if (/^Q\d+:/i.test(item)) {
          if (current) qaPairs.push(current);
          current = { q: item, a: [] };
        } else if (current) {
          current.a.push(item);
        }
      });
      if (current) qaPairs.push(current);

      return (
        <section
          key={id}
          id={id}
          className="content-section scroll-mt-24 border-t border-slate-100 pt-10 pb-10"
        >
          <SectionHeader section={section} />
          <div className="space-y-3">
            {qaPairs.length > 0
              ? qaPairs.map((pair, i) => (
                <details
                  key={i}
                  className="group border border-slate-200 rounded-xl overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none select-none bg-white hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-semibold text-[#0a2850] leading-snug pr-2">{pair.q}</span>
                    <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center shrink-0 group-open:bg-[#0F52BA] group-open:border-[#0F52BA] transition-all">
                      <FontAwesomeIcon
                        icon={faChevronRight}
                        className="w-2.5 h-2.5 text-slate-400 group-open:text-white group-open:rotate-90 transition-all duration-200"
                      />
                    </div>
                  </summary>
                  <div className="px-5 pb-5 pt-1 bg-white border-t border-slate-100">
                    {pair.a.map((ans, j) => (
                      <p key={j} className="text-sm text-slate-600 leading-relaxed font-normal mt-2">{ans}</p>
                    ))}
                  </div>
                </details>
              ))
              : items.map((text, i) => renderItem(text, i, type))}
          </div>
        </section>
      );
    }

    // ── SYMPTOMS / GENERIC / WHY / BENEFITS ───────────────────────────────
    return (
      <section
        key={id}
        id={id}
        className="content-section scroll-mt-24 border-t border-slate-100 pt-10 pb-10"
      >
        <SectionHeader section={section} />

        <div className="space-y-3">
          {nonBullets.map((text, i) => (
            <p key={i} className="text-sm text-slate-600 leading-relaxed font-normal">{text}</p>
          ))}
        </div>

        {bullets.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0 mt-4">
            {bullets.map((text, i) => renderItem(text, i + 1000, type))}
          </div>
        )}

        {specials.map((text, i) => renderItem(text, i + 2000, type))}

        {trustItems.length > 0 && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            {trustItems.map((text, i) => renderItem(text, i + 3000, type))}
          </div>
        )}
      </section>
    );
  }

  // ─── NAV ITEMS (deduplicated by type for side nav) ───────────────────────

  const navSections = filteredSections.slice(0, 8); // cap nav at 8 items

  // ─── RENDER ───────────────────────────────────────────────────────────────

  return (
    <main className="min-h-screen bg-white font-jakarta relative">
      <Navbar variant="solid" />

      {/* Reading Progress */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-slate-100 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#0F52BA] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#0a2850] pt-20 pb-12 sm:pt-28 sm:pb-16 overflow-hidden">
        {/* Background glows */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0F52BA] rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-blue-400 rounded-full blur-[60px] opacity-10 translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link
              href="/conditions-treated"
              className="inline-flex items-center gap-2 text-[#FFFF99]/80 hover:text-[#FFFF99] transition-all mb-5 text-[10px] font-black uppercase tracking-[0.3em] group"
            >
              <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:-translate-x-1 transition-all">
                <FontAwesomeIcon icon={faChevronLeft} className="w-2.5 h-2.5" />
              </div>
              Back to Specialties
            </Link>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] mb-3">
                  {cleanHeroTitle}
                </h1>
                <div className="h-1 w-16 bg-gradient-to-r from-[#FFFF99] to-transparent rounded-full mb-4" />
                <p className="max-w-2xl text-sm sm:text-base text-blue-100/70 font-medium leading-relaxed">
                  {cleanHeroSubtitle}
                </p>
              </motion.div>
            </div>

            <div className="hidden md:block shrink-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative group"
              >
                <div className="relative aspect-square w-28 h-28 rounded-[1.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-md flex items-center justify-center">
                  <FontAwesomeIcon icon={mappedCondition.Icon} className="w-12 h-12 text-[#FFFF99] drop-shadow-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BODY: SIDENAV + CONTENT ───────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:grid lg:grid-cols-[200px_1fr] lg:gap-12 lg:items-start">

        {/* ── DESKTOP SIDE NAV ─────────────────────────────────────────── */}
        <aside className="hidden lg:block sticky top-24 self-start" aria-label="Page sections">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-3 pb-3 border-b border-slate-100">
            On this page
          </p>
          <nav className="space-y-0.5">
            {navSections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={cn(
                  'flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150',
                  activeSection === sec.id
                    ? 'bg-blue-50 text-[#0F52BA] font-semibold'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                )}
              >
                <FontAwesomeIcon
                  icon={getNavIcon(sec.type)}
                  className={cn(
                    'w-3 h-3 shrink-0',
                    activeSection === sec.id ? 'text-[#0F52BA]' : 'text-slate-400'
                  )}
                />
                <span className="leading-tight line-clamp-2">{sec.title}</span>
              </button>
            ))}
          </nav>

          {/* Sticky CTA */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <Link
              href="/appointments"
              className="block w-full text-center text-[10px] font-black uppercase tracking-widest py-3 px-4 rounded-xl bg-[#0a2850] text-[#FFFF99] hover:bg-[#0F52BA] transition-colors duration-200"
            >
              Book Consultation
            </Link>
          </div>
        </aside>

        {/* ── MOBILE TOP NAV ───────────────────────────────────────────── */}
        <div className="lg:hidden mb-6 -mx-4 px-4 sticky top-[60px] z-30 bg-white/95 backdrop-blur-sm border-b border-slate-100 py-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Jump to section</p>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="text-xs text-[#0F52BA] font-semibold py-1 px-3 rounded-lg bg-blue-50"
            >
              {mobileNavOpen ? 'Close' : 'Menu'}
            </button>
          </div>
          {mobileNavOpen && (
            <div className="pt-2 pb-1 grid grid-cols-2 gap-1">
              {navSections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={cn(
                    'text-left text-xs px-3 py-2 rounded-lg font-medium transition-colors',
                    activeSection === sec.id
                      ? 'bg-blue-50 text-[#0F52BA] font-semibold'
                      : 'text-slate-500 hover:bg-slate-50'
                  )}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── MAIN CONTENT ─────────────────────────────────────────────── */}
        <div ref={contentRef} className="min-w-0">

          {filteredSections.map((section, sIdx) => (
            <div key={section.id}>
              {renderSection(section, sIdx)}

              {/* ── CTA BANNER after overview ─────────────────────────── */}
              {sIdx === 0 && (
                <div className="relative overflow-hidden rounded-2xl bg-[#0a2850] border-t-[3px] border-[#FFFF99] p-6 mb-4" role="complementary">
                  <div aria-hidden="true" className="absolute top-0 right-0 w-40 h-40 bg-[#0F52BA] rounded-full blur-[50px] opacity-30 -translate-y-1/2 translate-x-1/2" />
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
                          <FontAwesomeIcon icon={faUserDoctor} className="w-3.5 h-3.5 text-[#FFFF99]" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFFF99]/60">
                          Expert consultation
                        </p>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-white mb-1 leading-tight">
                        Expert care for {mappedCondition.title}
                      </h3>
                      <p className="text-xs text-blue-100/70 font-normal leading-relaxed max-w-sm">
                        Personalised diagnosis and advanced non-surgical treatment plans tailored to your recovery.
                      </p>
                    </div>
                    <Link
                      href="/appointments"
                      className="shrink-0 inline-block text-[10px] font-black uppercase tracking-widest py-3.5 px-6 rounded-xl bg-[#FFFF99] text-[#0a2850] hover:bg-white transition-colors duration-200 text-center whitespace-nowrap"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              )}

              {/* ── CLINICAL FOCUS after last section ─────────────────── */}
              {sIdx === filteredSections.length - 1 && (
                <div className="border-t border-slate-100 pt-10 pb-6">
                  {/* Section header */}
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-[#0F52BA]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-0.5">Why choose us</p>
                      <h2 className="text-xl sm:text-2xl font-black text-[#0a2850] tracking-tight">Clinical focus</h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { title: 'Precision diagnosis', desc: 'Targeted ultrasound assessment.' },
                      { title: 'Non-surgical focus', desc: 'Regenerative interventional care.' },
                      { title: 'Integrated recovery', desc: 'Evidence-based rehab protocols.' },
                      { title: 'Certified specialist', desc: 'DABRM & FIPP dual board credentials.' },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-100 hover:bg-blue-50/40 transition-colors duration-200"
                      >
                        <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-[#0F52BA] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-[#0a2850] leading-none mb-1">{item.title}</p>
                          <p className="text-xs text-slate-500 font-normal">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* ── FOOTER QUOTE ──────────────────────────────────────────── */}
          <div className="border-t border-slate-100 pt-10 pb-24 sm:pb-10">
            <blockquote className="mb-8">
              <p className="text-lg sm:text-2xl font-black text-[#0a2850] leading-snug">
                &ldquo;Early intervention is the key to preventing chronic pain and restoring mobility.&rdquo;
              </p>
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/assets/Dr.RRB Logo.png"
                  alt="Dr. RRB"
                  width={40}
                  height={40}
                  className="object-contain"
                  style={{ filter: 'brightness(0) invert(18%) sepia(89%) saturate(2000%) hue-rotate(210deg)' }}
                />
              </div>
              <div>
                <p className="text-xs font-black text-[#0a2850]">
                  Dr. RajaRajan Balasubramanian
                </p>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                  MBBS · MD · DNB · FNB (Pain Medicine) · FIPM · FIPP (WIP, USA) · DABRM (USA)
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                  Pain Management Specialist
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── MOBILE STICKY BOTTOM CTA ──────────────────────────────────────── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/90 backdrop-blur-sm border-t border-slate-100">
        <Link
          href="/appointments"
          className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#0a2850] text-[#FFFF99] text-xs font-black uppercase tracking-widest shadow-lg"
        >
          <FontAwesomeIcon icon={faUserDoctor} className="w-3.5 h-3.5" />
          Book a Consultation
        </Link>
      </div>
    </main>
  );
}