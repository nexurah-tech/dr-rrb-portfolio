'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ArrowUpRight, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface NavbarProps {
  /** 
   * 'transparent' — starts see-through over a dark hero, goes solid on scroll (home page)  
   * 'solid'       — always white/solid (sub-pages like /education)
   */
  variant?: 'transparent' | 'solid';
}

export default function Navbar({ variant = 'transparent' }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(variant === 'solid');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll detection — only meaningful for transparent variant
  useEffect(() => {
    if (variant === 'solid') return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [variant]);

  /** Smoothly scrolls to a section if on home page, otherwise navigates to /#id */
  const handleSectionClick = (id: string) => {
    setIsMenuOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        'fixed left-0 top-0 z-50 w-full transition-all duration-500 ease-out',
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 py-2 backdrop-blur-md [--nav-line:#0F52BA]'
          : 'bg-transparent py-3 [--nav-line:#FFFF99]',
      )}
    >
      <div className={cn(
        "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 transition-all duration-500",
        scrolled ? "min-h-14 md:min-h-16" : "min-h-14 md:min-h-24"
      )}>
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/Dr.RRB Logo.png"
            alt="Dr. RRB Logo"
            width={200}
            height={80}
            priority
            className={cn(
              'w-auto object-contain transition-all duration-500 will-change-[filter]',
              scrolled 
                ? 'h-12 md:h-14 [filter:brightness(0)_invert(17%)_sepia(86%)_saturate(3033%)_hue-rotate(216deg)_brightness(96%)_contrast(101%)] [-webkit-filter:brightness(0)_invert(17%)_sepia(86%)_saturate(3033%)_hue-rotate(216deg)_brightness(96%)_contrast(101%)]' 
                : 'h-12 md:h-20 brightness-100',
            )}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden shrink-0 items-center md:flex md:gap-6">
          <Link
            href="/"
            className={cn(
              'nav-link-lines text-[11px] font-extrabold uppercase tracking-[0.2em] transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-line)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              pathname === '/' && 'nav-link-lines--active',
              pathname === '/'
                ? scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]'
                : scrolled ? 'text-slate-500 hover:text-[#0F52BA]' : 'text-[#FFFF99]/60 hover:text-[#FFFF99]',
            )}
          >
            <span className="relative z-10 block tracking-widest">Home</span>
          </Link>
          {/* External Pages Links */}
          <Link
            href="/conditionsTreated"
            className={cn(
              'nav-link-lines text-[13px] font-extrabold uppercase tracking-[0.2em] transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-line)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              pathname.startsWith('/conditionsTreated') && 'nav-link-lines--active',
              pathname.startsWith('/conditionsTreated')
                ? scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]'
                : scrolled ? 'text-slate-500 hover:text-[#0F52BA]' : 'text-[#FFFF99]/60 hover:text-[#FFFF99]',
            )}
          >

            <span className="relative z-10 block tracking-widest">Conditions Treated</span>
          </Link>
          <Link
            href="/education"
            className={cn(
              'nav-link-lines text-[13px] font-extrabold uppercase tracking-[0.2em] transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-line)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              pathname === '/education' && 'nav-link-lines--active',
              pathname === '/education'
                ? scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]'
                : scrolled ? 'text-slate-500 hover:text-[#0F52BA]' : 'text-[#FFFF99]/60 hover:text-[#FFFF99]',
            )}
          >
            <span className="relative z-10 block tracking-widest">Education</span>
          </Link>
          <Link
            href="/experience"
            className={cn(
              'nav-link-lines text-[13px] font-extrabold uppercase tracking-[0.2em] transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-line)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              pathname === '/experience' && 'nav-link-lines--active',
              pathname === '/experience'
                ? scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]'
                : scrolled ? 'text-slate-500 hover:text-[#0F52BA]' : 'text-[#FFFF99]/60 hover:text-[#FFFF99]',
            )}
          >
            <span className="relative z-10 block tracking-widest">Experience</span>
          </Link>
          <Link
            href="/blog"
            className={cn(
              'nav-link-lines text-[13px] font-extrabold uppercase tracking-[0.2em] transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-line)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              pathname === '/blog' && 'nav-link-lines--active',
              pathname === '/blog'
                ? scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]'
                : scrolled ? 'text-slate-500 hover:text-[#0F52BA]' : 'text-[#FFFF99]/60 hover:text-[#FFFF99]',
            )}
          >
            <span className="relative z-10 block tracking-widest">Blog</span>
          </Link>
          {/* <a href="tel:+919677375851" className="hidden lg:flex items-center gap-2 mr-2">
            <div className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              scrolled ? "bg-brand-50 text-brand-600" : "bg-white/10 text-brand-200"
            )}>
              <Phone className="size-3.5" />
            </div>
            <span className={cn(
              "text-[11px] font-black tracking-widest",
              scrolled ? "text-slate-600" : "text-white/80"
            )}>
              +91 96773 75851
            </span>
          </a> */}
          <Link href="/appointments">
            <Button
              variant="outline"
              className={cn(
                "group relative ml-2 h-8 lg:h-9 overflow-hidden rounded-full border px-4 lg:px-5 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 shadow-sm bg-transparent",
                scrolled
                  ? "border-[#0F52BA] text-[#0F52BA] hover:text-white"
                  : "border-[#FFFF99] text-[#FFFF99] hover:text-[#0a2850]"
              )}
            >
              {/* Hover Background Sweep */}
              <div className={cn(
                "absolute inset-0 z-0 h-full w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
                scrolled ? "bg-[#0F52BA]" : "bg-[#FFFF99]"
              )} />
              <span className="relative z-10 flex items-center gap-1.5">
                Book Appointment
                <ArrowUpRight className="size-3 lg:size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Button>
          </Link>
        </div>
        {/* Mobile Hamburger */}
        <div className="flex md:hidden">
          <a
            href="tel:+919677375851"
            className={cn(
              "flex md:hidden items-center justify-center p-2 mr-1 transition-colors duration-300",
              scrolled ? "text-[#0F52BA]" : "text-[#FFFF99]"
            )}
            aria-label="Call now"
          >
            <Phone className="size-5" />
          </a>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className={cn(
                  'p-2 transition-colors duration-300',
                  scrolled ? 'text-[#0F52BA]' : 'text-[#FFFF99]',
                )}
              >
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col w-[300px] border-l-brand-100 bg-white/95 p-0 backdrop-blur-xl">
              <SheetHeader className="border-b border-brand-50 p-6 pt-8 text-left">
                <SheetTitle className="sr-only">Dr. RRB Menu</SheetTitle>
                <Image
                  src="/assets/Dr.RRB Logo.png"
                  alt="Dr. RRB Logo"
                  width={140}
                  height={56}
                  className="h-16 w-auto object-contain will-change-[filter] [filter:brightness(0)_invert(17%)_sepia(86%)_saturate(3033%)_hue-rotate(216deg)_brightness(96%)_contrast(101%)] [-webkit-filter:brightness(0)_invert(17%)_sepia(86%)_saturate(3033%)_hue-rotate(216deg)_brightness(96%)_contrast(101%)]"
                />
              </SheetHeader>
              <div className="flex flex-col gap-1 p-6">
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300',
                    pathname === '/'
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600',
                  )}
                >
                  Home
                  {pathname === '/' && (
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(15,82,186,0.4)]" />
                  )}
                </Link>
                {/* External Pages Links */}
                <Link
                  href="/conditionsTreated"
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300',
                    pathname.startsWith('/conditionsTreated')
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600',
                  )}
                >
                  Conditions Treated
                  {pathname.startsWith('/conditionsTreated') && (
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(15,82,186,0.4)]" />
                  )}
                </Link>

                <Link
                  href="/education"
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300',
                    pathname === '/education'
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600',
                  )}
                >
                  Education
                  {pathname === '/education' && (
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(15,82,186,0.4)]" />
                  )}
                </Link>

                <Link
                  href="/experience"
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300',
                    pathname === '/experience'
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600',
                  )}
                >
                  Experience
                  {pathname === '/experience' && (
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(15,82,186,0.4)]" />
                  )}
                </Link>

                <Link
                  href="/blog"
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300',
                    pathname === '/blog'
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600',
                  )}
                >
                  Blog
                  {pathname === '/blog' && (
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(15,82,186,0.4)]" />
                  )}
                </Link>

                <Link href="/appointments" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    className="mt-4 w-full rounded-xl bg-brand-600 py-6 text-xs font-black uppercase tracking-[0.2em] text-[#FFFF99] shadow-[0_8px_20px_rgba(15,82,186,0.2)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    Appointment
                    <ArrowUpRight className="size-4" />
                  </Button>
                </Link>
              </div>

              <div className="mt-auto px-10 pb-10 text-center">
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-300">
                  Precision · Care · Recovery
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

