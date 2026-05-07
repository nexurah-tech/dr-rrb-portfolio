'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, AlertCircle, Calendar, Copyright, Globe, Gavel } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function TermsAndConditions() {
  const sections = [
    {
      title: 'Acceptance of Terms',
      icon: Scale,
      content: 'By accessing and using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our services.'
    },
    {
      title: 'Medical Disclaimer',
      icon: AlertCircle,
      content: 'The information provided on this website is for educational and informational purposes only. It is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health providers with any questions you may have regarding a medical condition.'
    },
    {
      title: 'Appointment Scheduling',
      icon: Calendar,
      content: 'Requesting an appointment through our online portal does not constitute a confirmed medical booking until verified by our clinical staff. We reserve the right to reschedule or cancel appointments based on clinical availability and emergencies.'
    },
    {
      title: 'Intellectual Property',
      icon: Copyright,
      content: 'All content, including text, images, graphics, and medical articles published on this website, is the property of Dr. RajaRajan Balasubramanian and is protected by copyright laws. Unauthorized reproduction or distribution is strictly prohibited.'
    },
    {
      title: 'Limitation of Liability',
      icon: Globe,
      content: 'Dr. RajaRajan Balasubramanian and the clinical team shall not be held liable for any direct, indirect, or consequential damages resulting from the use or inability to use this website or the information contained herein.'
    },
    {
      title: 'Governing Law',
      icon: Gavel,
      content: 'These terms are governed by and construed in accordance with the laws of India. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the courts in Chennai, Tamil Nadu.'
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar variant="solid" />
      
      <div className="pt-24 md:pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Terms & Conditions</h1>
            <p className="text-slate-500 font-medium">Last updated: May 2026</p>
            <div className="w-20 h-1 bg-brand-600 mx-auto mt-6 rounded-full" />
          </motion.div>

          <div className="bg-white p-6 md:p-16 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="prose prose-slate max-w-none">
              {sections.map((section, idx) => (
                <section key={idx} className="mb-10 md:mb-12 last:mb-0">
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4 flex items-start gap-3">
                    <span className="text-brand-600/20 tabular-nums shrink-0 mt-1">{String(idx + 1).padStart(2, '0')}.</span>
                    <span className="flex-1">{section.title}</span>
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base md:text-lg font-medium">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
