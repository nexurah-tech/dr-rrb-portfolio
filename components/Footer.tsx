'use client';

import React from 'react';
import { Linkedin, Facebook, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030d1f] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-poppins font-bold tracking-tight text-white">
                Dr. RajaRajan <span className="text-[#FFFF99]">Balasubramanian</span>
                <span className="block text-[8px] text-white/50 mt-1 tracking-widest font-bold uppercase">MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)</span>
              </h2>
              <p className="text-white/60 text-[11px] font-medium tracking-wide uppercase">
                Interventional Pain & Spine Specialist
              </p>
            </div>
            <p className="text-white/40 text-xs leading-relaxed max-w-sm font-ibm">
              India&apos;s First National Board and American Board Certified Specialist dedicated to restoring quality of life through precision interventional pain management.
            </p>
            <div className="flex items-center gap-4">
              {[
                { href: 'https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/', Icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', Icon: Instagram, label: 'Instagram' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#FFFF99]/80 hover:bg-[#FFFF99]/10 hover:text-[#FFFF99] transition-all"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-[#FFFF99] text-[10px] font-black uppercase tracking-[0.2em] mb-4">Quick Navigation</h3>
              <ul className="space-y-2.5">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'Conditions Treated', href: '/conditions-treated' },
                  { name: 'Education', href: '/education' },
                  { name: 'Experience', href: '/experience' },
                  { name: 'Blog', href: '/blog' },
                  { name: 'Book Appointment', href: '/appointments' },
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/50 text-[12px] hover:text-[#FFFF99] transition-colors duration-200 flex items-center gap-2 group">
                      <span className="w-1.5 h-[1px] bg-[#FFFF99]/30 group-hover:w-3 transition-all" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-2">
              <h3 className="text-[#FFFF99] text-[10px] font-black uppercase tracking-[0.2em] mb-4">Locations Served</h3>
              <ul className="space-y-2.5">
                {[
                  { name: 'Tambaram', href: '/locations/tambaram' },
                  { name: 'Kattankulathur', href: '/locations/kattankulathur' },
                  { name: 'Oragadam', href: '/locations/oragadam' },
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/50 text-[12px] hover:text-[#FFFF99] transition-colors duration-200 flex items-center gap-2 group">
                      <span className="w-1.5 h-[1px] bg-[#FFFF99]/30 group-hover:w-3 transition-all" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-[#FFFF99] text-[10px] font-black uppercase tracking-[0.2em]">Direct Contact</h3>
            <div className="space-y-4">
              <a href="mailto:rajpaincare@gmail.com" className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:text-[#FFFF99] transition-colors shrink-0">
                  <Mail className="size-3.5" />
                </div>
                <div className="space-y-0.5 overflow-hidden">
                  <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Email</p>
                  <p className="text-white/60 text-[12px] group-hover:text-white transition-colors truncate">rajpaincare@gmail.com</p>
                </div>
              </a>
              <a href="tel:+919677375851" className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:text-[#FFFF99] transition-colors shrink-0">
                  <Phone className="size-3.5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Phone</p>
                  <p className="text-white/60 text-[12px] group-hover:text-white transition-colors">+91 96773 75851</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 shrink-0">
                  <Clock className="size-3.5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Timings</p>
                  <p className="text-white/60 text-[12px]">10 AM - 1 PM | 4 PM - 8 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 shrink-0">
                  <MapPin className="size-3.5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Address</p>
                  <p className="text-white/60 text-[11px] leading-snug">
                    1/164, GST Rd, Singaperumal Koil, Tamil Nadu 603204
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-[#FFFF99] text-[10px] font-black uppercase tracking-[0.2em]">Our Location</h3>
            <div className="relative w-full h-[180px] rounded-xl overflow-hidden border border-white/10 group">
              <iframe
                title="Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3893.5857!2d80.0035694!3d12.7622342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52fb8870bf127b%3A0x5da108d99dbb6a52!2sDr.%20RajaRajan%20Balasubramanian!5e0!3m2!1sen!2sin!4v1715070000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-500"
              />
              <div className="absolute bottom-2 right-2 flex gap-1.5">
                <a
                  href="https://maps.app.goo.gl/eX9uX2DsGS2TJXZF6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2 py-1 rounded bg-[#FFFF99] text-[#0a2850] text-[9px] font-bold uppercase tracking-wider shadow-lg hover:bg-white transition-colors"
                >
                  <MapPin className="size-2.5" />
                  View Larger
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 pb-10">
          {/* Line 1: Copyright & Legal */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 text-center md:text-left">
            <div className="flex flex-col gap-2">
              <p className="text-[11px] md:text-[12px] text-white/30 font-medium tracking-wide">
                © {currentYear} Dr. RajaRajan Balasubramanian. All rights reserved.
              </p>
              <p className="text-[9px] md:text-[10px] text-white/10 uppercase font-bold tracking-widest leading-relaxed max-w-[280px] md:max-w-none mx-auto md:mx-0">
                MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP, DABRM
              </p>
            </div>
            <div className="flex items-center justify-center gap-8">
              <a href="/privacy-policy" className="text-[10px] md:text-[11px] text-white/40 hover:text-[#FFFF99] uppercase tracking-[0.2em] font-bold transition-colors">
                Privacy <span className="hidden md:inline">Policy</span>
              </a>
              <a href="/terms" className="text-[10px] md:text-[11px] text-white/40 hover:text-[#FFFF99] uppercase tracking-[0.2em] font-bold transition-colors">
                Terms <span className="hidden md:inline">& Conditions</span>
              </a>
            </div>
          </div>

          {/* Line 2: Builder Credit & Mantra */}
          <div className="flex flex-col items-center justify-center gap-6 pt-6 border-t border-white/[0.02]">
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-[9px] text-white/40 font-bold uppercase tracking-[0.2em]">Built by</span>
              <a 
                href="https://www.cr8ive.in" 
                target="_blank" 
                rel="nofollow noopener noreferrer" 
                className="relative h-[18px] w-20 -ml-0.5 opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-105"
              >
                <Image 
                  src="/images/cr8ive-logo.png" 
                  alt="CR8IVE.IN" 
                  fill 
                  className="object-contain object-left" 
                  style={{ filter: 'invert(99%) sepia(35%) saturate(771%) hue-rotate(324deg) brightness(108%) contrast(101%)' }}
                />
              </a>
            </div>

            <div className="flex items-center justify-center">
              <span className="text-[10px] text-[#FFFF99]/20 uppercase tracking-[0.4em] font-black whitespace-nowrap">
                Precision <span className="text-white/5 mx-1">·</span> Care <span className="text-white/5 mx-1">·</span> Recovery
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
