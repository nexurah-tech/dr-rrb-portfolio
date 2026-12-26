'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, UserCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: 'Introduction',
      icon: Eye,
      content: 'At the clinic of Dr. RajaRajan Balasubramanian, we prioritize the privacy and confidentiality of our patients and website visitors. This Privacy Policy outlines how we collect, use, and safeguard your personal and medical information when you use our website and services.'
    },
    {
      title: 'Information Collection',
      icon: UserCheck,
      content: 'We collect information that you voluntarily provide to us, such as your name, email address, phone number, and medical history when you book an appointment or fill out a contact form. We also collect non-personal data through cookies to improve your browsing experience.'
    },
    {
      title: 'Use of Information',
      icon: FileText,
      content: 'Your information is used strictly for medical consultations, appointment scheduling, and clinical communication. We may also use your contact details to provide updates regarding your treatment or to share relevant health-related information.'
    },
    {
      title: 'Data Security',
      icon: Lock,
      content: 'We implement industry-standard security measures to protect your sensitive data from unauthorized access, disclosure, or alteration. All electronic medical records and personal details are stored in secure environments compliant with medical privacy standards.'
    },
    {
      title: 'Third-Party Disclosure',
      icon: Shield,
      content: 'We do not sell, trade, or otherwise transfer your personal information to outside parties. This does not include trusted third parties who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.'
    },
    {
      title: 'Appointment Requests Through ChatGPT',
      icon: UserCheck,
      content: 'Patients may use the Dr. RRB Pain Care integration in ChatGPT to check clinic information and availability, request appointments, and check appointment status. When you confirm a booking request, the information you provide, including your name, email address, phone number, preferred date and time, and any optional reason you choose to share, is sent to the clinic booking system. An appointment reference is generated. Do not submit unnecessary medical information, medical records, or other sensitive documents through the booking integration. ChatGPT is a separate service and its own privacy terms apply to your interactions with it.'
    },
    {
      title: 'Retention and Deletion Requests',
      icon: Lock,
      content: 'Appointment records are retained in the clinic booking system until the clinic manually deletes them. To request deletion or correction of your appointment information, contact the clinic by phone or WhatsApp at +91 96773 75851. The clinic may need to verify your identity and assess the request in light of applicable record-keeping obligations. Deleting an appointment record from the clinic system does not automatically delete your ChatGPT conversation.'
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
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Privacy Policy</h1>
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
