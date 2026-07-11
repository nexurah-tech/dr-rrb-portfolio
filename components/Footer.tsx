'use client';

import React from 'react';
import { Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030d1f] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-poppins font-bold tracking-tight text-white">
                Dr. RajaRajan <span className="text-[#FFFF99]">Balasubramanian</span>
                <span className="block text-[8px] text-white/50 mt-1 tracking-widest font-bold uppercase">MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)</span>
              </h2>
              <p className="text-white/60 text-sm font-medium tracking-wide uppercase">
                Interventional Pain & Spine Specialist
              </p>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm font-ibm">
              India&apos;s First National Board and American Board Certified Specialist dedicated to restoring quality of life through precision interventional pain management and regenerative medicine.
            </p>
            <div className="flex items-center gap-4">
              {[
                { href: 'https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/', Icon: Linkedin, label: 'LinkedIn' },
                // { href: '#', Icon: Facebook, label: 'Facebook' },
                { href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', Icon: Instagram, label: 'Instagram' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#FFFF99]/80 hover:bg-[#FFFF99]/10 hover:text-[#FFFF99] hover:border-[#FFFF99]/30 transition-all duration-300"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-[#FFFF99] text-xs font-black uppercase tracking-[0.2em]">Quick Navigation</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Conditions Treated', href: '/conditions-treated' },
                { name: 'Education', href: '/education' },
                { name: 'Experience', href: '/experience' },
                { name: 'Blog', href: '/blog' },
                { name: 'Book Appointment', href: '/appointments' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/50 text-[13px] hover:text-[#FFFF99] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1.5 h-[1px] bg-[#FFFF99]/30 group-hover:w-3 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-6">
            <h3 className="text-[#FFFF99] text-xs font-black uppercase tracking-[0.2em]">Direct Contact</h3>
            <div className="space-y-4">
              <a href="mailto:rajpaincare@gmail.com" className="flex items-start gap-4 group">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:text-[#FFFF99] transition-colors">
                  <Mail className="size-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] uppercase tracking-tighter text-white/30 font-bold">Email Address</p>
                  <p className="text-white/60 text-sm group-hover:text-white transition-colors">rajpaincare@gmail.com</p>
                </div>
              </a>
              <a href="tel:+919677375851" className="flex items-start gap-4 group">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:text-[#FFFF99] transition-colors">
                  <Phone className="size-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] uppercase tracking-tighter text-white/30 font-bold">Phone Number</p>
                  <p className="text-white/60 text-sm group-hover:text-white transition-colors">+91 96773 75851</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40">
                  <MapPin className="size-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] uppercase tracking-tighter text-white/30 font-bold">Location</p>
                  <p className="text-white/60 text-sm">1/164, GST Rd, Singaperumal Koil, Tamil Nadu 603204</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <p className="text-[11px] text-white/30 font-medium">
              © {currentYear} Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA). All rights reserved.
            </p>
            <div className="hidden md:block w-px h-3 bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Build by</span>
              <a href="https://www.cr8ive.in" target="_blank" rel="noopener noreferrer" className="group flex items-center font-black tracking-tighter text-sm sm:text-base transition-all duration-300">

                <span className="text-white group-hover:text-[#FFFF99] transition-colors">CR</span>
                <span className="text-white/40">8</span>
                <span className="text-white group-hover:text-[#FFFF99] transition-colors">IVE</span>
                <span className="text-[#FFFF99]">.</span>
                <span className="text-white group-hover:text-[#FFFF99] transition-colors">IN</span>
              </a>
            </div>




          </div>
          <div className="flex items-center gap-6">
            <span className="text-[10px] text-white/10 uppercase tracking-widest font-bold font-ibm">Precision · Care · Recovery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
