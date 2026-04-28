'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Target, HeartPulse, UserCheck, AlertCircle, Sparkles, Plus, Minus, Microscope, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function TNFaq() {
  const faqData = [
    {
      id: 'item-1',
      question: 'What is Trigeminal Neuralgia (TN)?',
      icon: <Activity className="size-4" />,
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 leading-relaxed font-medium text-[13px]">
            Trigeminal neuralgia is a chronic facial pain condition involving the trigeminal nerve. It is widely regarded as one of the most intense pain conditions in medicine, described as electric shock-like pain.
          </p>
          <div className="space-y-2">
            <h4 className="text-[10px] font-black text-brand-600 uppercase tracking-widest">Key Symptoms:</h4>
            <ul className="grid grid-cols-1 gap-2">
              {[
                "Sudden, severe, stabbing facial pain",
                "Electric shock-like episodes lasting seconds to minutes",
                "Triggered by chewing, speaking, or brushing teeth",
                "Pain from a gentle breeze on the face",
                "Typically affects one side of the face"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-[11px] font-bold text-brand-950">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'item-2',
      question: 'Why "Suicidal Disease"?',
      icon: <AlertCircle className="size-4" />,
      content: (
        <div className="space-y-3">
          <p className="text-slate-600 leading-relaxed text-[13px]">
            Historically referred to as a “suicidal disease” due to the extreme severity of pain that significantly impacts life, nutrition, and sleep.
          </p>
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg space-y-2">
            <p className="text-[11px] font-bold text-slate-700 leading-relaxed">
              Patients may develop anxiety, depression, and fear of triggering pain episodes. Simple daily activities become distressing.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Sparkles className="size-3 text-brand-600" />
              <span className="text-[11px] font-black text-brand-700 uppercase">Modern care offers high treatability</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'item-3',
      question: 'Causes of Trigeminal Neuralgia',
      icon: <Microscope className="size-4" />,
      content: (
        <div className="grid grid-cols-1 gap-3">
          <p className="text-slate-600 text-[13px]">Common causes include structural or biological changes to the nerve:</p>
          {[
            { title: "Vascular Compression", desc: "Nerve compressed by a blood vessel" },
            { title: "Nerve Changes", desc: "Age-related changes in nerve health" },
            { title: "Neurological Issues", desc: "Multiple sclerosis or nerve damage" },
            { title: "Structural Anomalies", desc: "Tumors or structural abnormalities" }
          ].map((cause, i) => (
            <div key={i} className="p-3 border border-slate-100 rounded-lg bg-white shadow-sm flex items-center gap-4">
              <div className="flex-1">
                <h4 className="font-black text-brand-950 text-[11px] mb-0.5 uppercase tracking-tight">{cause.title}</h4>
                <p className="text-[10px] text-slate-500">{cause.desc}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'item-4',
      question: 'Treatment: Medical Management',
      icon: <ShieldCheck className="size-4" />,
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-[13px]">Initial treatment often involves medications that stabilize nerve activity.</p>
          <div className="border border-brand-100 rounded-xl p-4 bg-brand-50/50">
            <h4 className="text-[10px] font-black text-brand-950 mb-3 uppercase tracking-widest">Important Considerations:</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Target className="size-3 text-brand-600 mt-0.5" />
                <p className="text-[11px] font-bold text-slate-700 leading-tight">Some patients develop drug resistance over time.</p>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="size-3 text-brand-600 mt-0.5" />
                <p className="text-[11px] font-bold text-slate-700 leading-tight">Side effects like dizziness, fatigue, and imbalance may occur.</p>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-black text-brand-600 text-center uppercase tracking-tighter">Interventional procedures are recommended when medications fail.</p>
        </div>
      ),
    },
    {
      id: 'item-5',
      question: 'Radiofrequency Ablation (RF Ablation)',
      icon: <Target className="size-4" />,
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-[13px]">Minimally invasive procedure using controlled heat to block pain signals. Key advantages include:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              "Long-lasting pain relief",
              "90%+ High success rate",
              "Precise imaging guidance",
              "Day-care procedure",
              "Minimal downtime",
              "Reduced drug dependence"
            ].map(b => (
              <div key={b} className="flex items-center gap-2 text-[10px] font-bold text-slate-700 bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">
                <Plus className="size-3 text-brand-500" /> {b}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'item-6',
      question: 'Balloon Compression Treatment',
      icon: <HeartPulse className="size-4" />,
      content: (
        <div className="space-y-3">
          <p className="text-slate-600 text-[13px]">Effective procedure where a balloon gently compresses the nerve to interrupt pain transmission.</p>
          <div className="space-y-2 mt-4">
            <h4 className="text-[10px] font-black text-brand-600 uppercase tracking-widest pl-1">Primary Benefits:</h4>
            <div className="flex flex-wrap gap-2">
              {["Rapid relief", "Ideal for elderly", "Short procedure", "Safe technique", "Minimal stay"].map(t => (
                <span key={t} className="px-3 py-1.5 bg-brand-600 text-white rounded-lg text-[9px] font-black uppercase tracking-tight">{t}</span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'item-7',
      question: 'When to Consult a Specialist?',
      icon: <Calendar className="size-4" />,
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-[13px]">Seek expert care if you experience any of the following:</p>
          <div className="grid grid-cols-1 gap-2">
            {[
              "Severe, recurring facial pain episodes",
              "Pain triggered by common routine activities",
              "Inadequate relief from current medications",
              "Side effects from long-term drug therapy"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/50 rounded-xl">
                <div className="size-2 rounded-full bg-brand-500" />
                <span className="text-[11px] font-bold text-brand-950 uppercase tracking-tighter">{point}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'item-8',
      question: 'Why Choose Our Centre?',
      icon: <UserCheck className="size-4" />,
      content: (
        <div className="grid grid-cols-1 gap-2">
          {[
            "Expertise in Trigeminal Neuralgia treatment",
            "Advanced procedures with precision imaging",
            "Personalized, patient-centered care",
            "Focus on minimally invasive solutions",
            "Comprehensive chronic pain management"
          ].map(w => (
            <div key={w} className="flex items-center gap-3 p-3 bg-brand-50 border border-brand-100 rounded-xl group/item hover:bg-brand-600 transition-colors">
              <ShieldCheck size={14} className="text-brand-600 group-hover/item:text-white" />
              <span className="text-[11px] font-black text-brand-950 uppercase tracking-tight group-hover/item:text-white">{w}</span>
            </div>
          ))}
        </div>
      ),
    }
  ];

  return (
    <section id="tn-faq" className="py-12 bg-slate-50 relative overflow-hidden">
      {/* Structural Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 w-[300px] h-[300px] border-[20px] border-brand-500 rounded-full" />
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[40px] border-brand-500 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-heading text-[10px] font-bold uppercase tracking-[0.35em] text-brand-600 mb-3 px-3 py-1 bg-brand-50 rounded-full">
              <Microscope className="size-3" />
              Advanced Facial Pain Management
            </span>
            <h2 className="text-[26px] sm:text-4xl md:text-5xl font-black text-brand-950 tracking-tight leading-[0.95]">
              Expert Care for <br />
              <span className="text-brand-600">Severe Facial Pain</span>
            </h2>
            <p className="mt-4 text-slate-500 font-medium text-[13px] sm:text-base max-w-xl border-l-2 border-brand-200 pl-6">
              Specialized minimally invasive treatments for trigeminal neuralgia, helping you regain comfort and a pain-free quality of life.
            </p>
          </div>
          <div className="flex items-center gap-4 border-l-4 border-[#FFFF99] pl-6 py-3 bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] rounded-r-xl self-start lg:self-center">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Pain Status</span>
              <span className="text-lg sm:text-2xl font-black text-brand-600 uppercase tracking-wide">Highly Treatable</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
          <Accordion type="single" collapsible className="space-y-4">
            {faqData.slice(0, 4).map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="group border border-brand-600/30 rounded-2xl overflow-hidden bg-white transition-all duration-700 data-[state=open]:ring-2 data-[state=open]:ring-brand-500/20 data-[state=open]:border-brand-500/30 data-[state=open]:shadow-2xl">
                <AccordionTrigger className="px-3 py-3.5 sm:px-6 sm:py-5 hover:no-underline data-[state=open]:bg-brand-600 data-[state=open]:text-white [&>svg]:hidden relative">
                  <div className="flex items-center gap-2.5 sm:gap-4 text-left w-full z-10">
                    <div className="flex h-7.5 w-7.5 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400 group-data-[state=open]:bg-white/20 group-data-[state=open]:text-white transition-all duration-500 group-data-[state=open]:rotate-3">
                      {faq.icon}
                    </div>
                    <span className="text-[12.5px] sm:text-[15px] font-black tracking-tight flex-1 leading-tight">{faq.question}</span>
                    <div className="shrink-0 size-6 sm:size-8 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100 text-slate-400 transition-all duration-500 group-data-[state=open]:bg-white group-data-[state=open]:text-brand-600 group-data-[state=open]:shadow-lg">
                      <Plus size={12} className="group-data-[state=open]:hidden" />
                      <Minus size={12} className="hidden group-data-[state=open]:block" />
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-0">
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { type: "spring", stiffness: 350, damping: 35 },
                      opacity: { duration: 0.3 }
                    }}
                    className="relative bg-gradient-to-b from-slate-50/30 to-white"
                  >
                    <div className="px-8 py-8 border-t border-slate-100">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="relative pl-6 border-l-2 border-brand-500/15 group-data-[state=open]:border-brand-500/50 transition-colors duration-700"
                      >
                        <div className="absolute -left-[2px] top-0 bottom-0 w-[2px] bg-brand-500 shadow-[0_0_10px_#0F52BA] opacity-0 group-data-[state=open]:opacity-100 transition-opacity duration-700" />
                        {faq.content}
                      </motion.div>
                    </div>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Accordion type="single" collapsible className="space-y-4">
            {faqData.slice(4).map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="group border border-brand-600/30 rounded-2xl overflow-hidden bg-white transition-all duration-700 data-[state=open]:ring-2 data-[state=open]:ring-brand-500/20 data-[state=open]:border-brand-500/30 data-[state=open]:shadow-2xl">
                <AccordionTrigger className="px-3 py-3.5 sm:px-6 sm:py-5 hover:no-underline data-[state=open]:bg-brand-600 data-[state=open]:text-white [&>svg]:hidden relative">
                  <div className="flex items-center gap-2.5 sm:gap-4 text-left w-full z-10">
                    <div className="flex h-7.5 w-7.5 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400 group-data-[state=open]:bg-white/20 group-data-[state=open]:text-white transition-all duration-500 group-data-[state=open]:rotate-3">
                      {faq.icon}
                    </div>
                    <span className="text-[12.5px] sm:text-[15px] font-black tracking-tight flex-1 leading-tight">{faq.question}</span>
                    <div className="shrink-0 size-6 sm:size-8 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100 text-slate-400 transition-all duration-500 group-data-[state=open]:bg-white group-data-[state=open]:text-brand-600 group-data-[state=open]:shadow-lg">
                      <Plus size={12} className="group-data-[state=open]:hidden" />
                      <Minus size={12} className="hidden group-data-[state=open]:block" />
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-0">
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { type: "spring", stiffness: 350, damping: 35 },
                      opacity: { duration: 0.3 }
                    }}
                    className="relative bg-gradient-to-b from-slate-50/30 to-white"
                  >
                    <div className="px-8 py-8 border-t border-slate-100">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="relative pl-6 border-l-2 border-brand-500/15 group-data-[state=open]:border-brand-500/50 transition-colors duration-700"
                      >
                        <div className="absolute -left-[2px] top-0 bottom-0 w-[2px] bg-brand-500 shadow-[0_0_10px_#0F52BA] opacity-0 group-data-[state=open]:opacity-100 transition-opacity duration-700" />
                        {faq.content}
                      </motion.div>
                    </div>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 relative overflow-hidden rounded-[1.5rem] sm:rounded-[2.5rem] bg-brand-950 border border-white/10 shadow-2xl group">
          {/* Layered Brand Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-950" />
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-brand-500/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 px-5 pt-6 pb-6 sm:px-10 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-10">
            <div className="flex-1 max-w-2xl text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-[7.5px] sm:text-[10px] font-black text-[#FFFF99] uppercase tracking-[0.2em] mb-2 sm:mb-4">
                <Activity className="size-2.5 animate-pulse" />
                First Step Toward Recovery
              </span>
              <motion.h3
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                className="text-[17px] sm:text-[32px] lg:text-[32px] font-black text-white mb-0 sm:mb-4 leading-[1.2] tracking-tight"
              >
                Start Your Journey Toward <br />
                <span className="text-[#FFFF99]">Lasting Relief</span>
              </motion.h3>
              <p className="hidden sm:block text-slate-400 font-medium text-sm sm:text-[15px] leading-relaxed border-l-2 border-[#FFFF99]/20 pl-6">
                Early intervention with modern interventional techniques like radiofrequency ablation and balloon compression can offer effective and lasting relief.
              </p>
            </div>

            <div className="flex shrink-0">
              <Button
                className="h-11 sm:h-16 px-5 sm:px-10 rounded-lg sm:rounded-2xl bg-[#FFFF99] text-brand-950 font-black text-[9.5px] sm:text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_15px_40px_-10px_rgba(255,255,153,0.3)] hover:bg-[#ffffb3] flex items-center justify-center gap-2 sm:gap-4 group/btn w-full sm:w-auto"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Consult Our Specialists
                <ArrowRight className="size-3 sm:size-5 transition-transform duration-500 group-hover/btn:translate-x-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
