'use client';

import { motion } from 'framer-motion';
import {
  Mail,
  ShieldCheck,
  Linkedin,
  Facebook,
  Instagram,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { PhoneRingIcon } from '@/components/icons/PhoneRingIcon';

const NOISE_BG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

const social = [
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/dr-rajarajan-balasubramanian-md-fnb-pain-medicine-fipp-usa-a6784a381/', label: 'LinkedIn' },
  // { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Instagram, href: 'https://www.instagram.com/dr.rajarajan.b?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', label: 'Instagram' },
  { Icon: Mail, href: 'mailto:rajarajan.b1994@gmail.com', label: 'Email' },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#020a18] text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-40%,rgba(15,82,186,0.55),transparent_55%),radial-gradient(ellipse_70%_50%_at_100%_100%,rgba(255,255,153,0.09),transparent_50%),linear-gradient(165deg,#04132d_0%,#0a2860_42%,#051a3d_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: NOISE_BG }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#FFFF99]/[0.07] blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[#0F52BA]/40 blur-[90px]"
        aria-hidden
      />

      {/* Fine grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%,black,transparent)',
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left — editorial */}
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="relative"
            >
              <motion.div
                custom={0}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#FFFF99]/90 backdrop-blur-md"
              >
                <Sparkles className="size-4 text-[#FFFF99]" strokeWidth={2} aria-hidden />
                Consultation
              </motion.div>

              <motion.h2
                custom={1}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-4 font-heading text-[clamp(1.75rem,5vw,3rem)] font-black leading-tight tracking-tight whitespace-nowrap"
              >
                <span className="text-white/90">Get in </span>
                <span className="bg-gradient-to-r from-[#FFFF99] via-white to-[#FFFF99] bg-clip-text text-transparent">
                  touch
                </span>
              </motion.h2>

              <motion.p
                custom={2}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-3 max-w-md text-sm leading-relaxed text-white/55"
              >
                Appointments, referrals, and professional enquiries — use the channels that suit you. Patient-facing
                requests are answered as a priority.
              </motion.p>

              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {['Pain & Spine Specialist', 'Interventional medicine', 'Evidence-Based Care'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 transition-colors hover:border-[#FFFF99]/20 hover:text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div
                custom={4}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-10 border-t border-white/10 pt-8"
              >
                <div className="flex items-center gap-3">
                  <div className="h-0.5 w-8 bg-[#FFFF99]/30" />
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#FFFF99]/50">Principal Consultant</p>
                </div>
                <p className="mt-2 font-heading text-2xl font-black tracking-tight text-white sm:text-3xl">
                  RajaRajan <span className="bg-gradient-to-r from-[#FFFF99] to-white bg-clip-text text-transparent">Balasubramanian</span>
                  <span className="block text-[8px] font-bold text-[#FFFF99]/50 uppercase tracking-[0.2em] mt-1">MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA)</span>
                </p>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-3">
                {social.map(({ Icon, href, label }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/40 backdrop-blur-md transition-all hover:border-[#FFFF99]/40 hover:bg-[#FFFF99]/10 hover:text-[#FFFF99]"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — bento */}
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="relative rounded-2xl p-px shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.45)]">
              <div
                className="absolute inset-0 rounded-2xl opacity-90"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,153,0.35) 0%, rgba(15,82,186,0.35) 45%, rgba(255,255,153,0.12) 100%)',
                }}
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-2xl bg-[#040f24]/92 backdrop-blur-2xl">
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-[#0F52BA]/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative grid grid-cols-1 gap-2.5 p-2.5 sm:gap-3 sm:p-3 md:p-4 lg:grid-cols-12 lg:grid-rows-[auto_auto_auto]">
                  {/* Phone — Expanded to full width */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.08] to-transparent p-6 sm:p-8 lg:col-span-12 lg:row-span-2"
                  >
                    <div
                      className="pointer-events-none absolute -right-4 -top-4 h-48 w-48 rounded-full bg-[#FFFF99]/10 blur-3xl transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                      <div className="flex-1">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFF99] text-[#0F52BA] shadow-[0_0_30px_rgba(255,255,153,0.3)] ring-4 ring-[#FFFF99]/10">
                          <PhoneRingIcon className="h-7 w-7" />
                        </div>
                        <h3 className="mt-6 font-heading text-[12px] font-bold uppercase tracking-[0.4em] text-[#FFFF99]">
                          Direct Clinic Lines
                        </h3>
                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/50">
                          Connect immediately with our primary clinics for appointments, professional consultations, or medical emergencies.
                        </p>
                      </div>

                      <div className="mt-8 flex w-full flex-col gap-3 sm:mt-0 sm:max-w-xs">
                        <motion.a
                          href="tel:+919677375851"
                          whileHover={{ scale: 1.02, x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className="group/btn relative flex items-center justify-between overflow-hidden rounded-xl bg-[#FFFF99] px-6 py-4 font-heading text-[14px] font-black tracking-wide text-[#0F52BA] shadow-[0_10px_30px_-5px_rgba(255,255,153,0.3)] transition-all hover:shadow-[0_15px_45px_-8px_rgba(255,255,153,0.4)]"
                        >
                          <span>96773 75851</span>
                          <ArrowUpRight className="size-5 opacity-40 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </motion.a>
                        <motion.a
                          href="tel:+916377311710"
                          whileHover={{ scale: 1.02, x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className="group/btn flex items-center justify-between rounded-xl border border-white/20 bg-white/[0.05] px-6 py-4 font-heading text-[14px] font-bold text-white backdrop-blur-md transition-all hover:border-[#FFFF99]/40 hover:bg-white/[0.08]"
                        >
                          <span>63773 11710</span>
                          <ArrowUpRight className="size-5 text-white/30 transition-colors group-hover/btn:text-[#FFFF99]" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>

                  {/* Registration bar */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col gap-5 rounded-2xl border border-emerald-500/15 bg-gradient-to-r from-emerald-500/[0.08] via-[#040f24] to-[#040f24] p-6 sm:flex-row sm:items-center sm:justify-between lg:col-span-12"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20 transition-transform group-hover:scale-105">
                        <ShieldCheck className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                      </div>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-400/40">
                          Primary Medical registration
                        </h3>
                        <div className="mt-1 flex items-baseline gap-2">
                          <p className="font-heading text-lg font-black tracking-tight text-emerald-50 sm:text-xl">
                            TNMC: 123148
                          </p>
                          <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-400">Verified</span>
                        </div>
                      </div>
                    </div>
                    <p className="max-w-[280px] text-[11px] leading-relaxed text-white/30 sm:text-right">
                      Compliant with medical council regulations for professional practice.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left"
        >
          <p className="max-w-md text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
            Excellence in interventional pain medicine
          </p>
          <p className="text-xs text-white/35">© 2026 Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA). All rights reserved.</p>
        </motion.footer>
      </div>
    </section>
  );
}
