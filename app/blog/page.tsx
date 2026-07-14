'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowUpRight, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

interface BlogPost {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  accentColor: string;
  published: boolean;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = () => {
      setLoading(true);
      fetch('/api/blog?t=' + Date.now(), { cache: 'no-store' })
        .then(r => r.json())
        .then(d => { if (d.success) setPosts(d.posts); })
        .catch(console.error)
        .finally(() => setLoading(false));
    };

    load();
    window.addEventListener('pageshow', (e) => { if (e.persisted) load(); });
    return () => window.removeEventListener('pageshow', load);
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];
  const published = posts.filter(p => p.published);
  const filtered = activeCategory === 'All' ? published : published.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white">
      <Navbar variant="solid" />

      {/* ─── Hero Banner (Conditions Treated Style) ─── */}
      <section className="relative bg-[#0a2850] pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute inset-0 z-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#0F52BA] rounded-full blur-[100px] opacity-40"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="opacity-100 transition-opacity">
            <span className="inline-flex items-center gap-2 text-[10px] font-black text-[#FFFF99] uppercase tracking-[0.4em] mb-4">
              <span className="w-5 h-px bg-[#FFFF99] block" />
              <BookOpen className="w-3 h-3" /> 
              Clinical Journal
              <span className="w-5 h-px bg-[#FFFF99] block" />
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-4 leading-none">
              Medical <span className="text-[#FFFF99]">Insights</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/80 font-medium leading-relaxed">
              Expert perspectives on pain medicine, patient care, and advances in interventional pain management by Dr. RajaRajan Balasubramanian.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Category Filter (Minimalist Design) ─── */}
      {categories.length > 1 && (
        <div className="bg-white sticky top-[64px] z-30 border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-10 overflow-x-auto no-scrollbar py-1">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`relative py-5 text-[11px] font-black uppercase tracking-[0.25em] whitespace-nowrap transition-all duration-300 ${
                    activeCategory === cat
                      ? 'text-brand-600'
                      : 'text-slate-400 hover:text-brand-600'
                  }`}>
                  {cat}
                  {activeCategory === cat && (
                    <motion.div layoutId="cat-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-600 rounded-t-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── Article List (Featured + Grid) ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-6">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`animate-pulse py-12 ${n % 2 !== 0 ? "md:border-r md:border-slate-100 md:pr-12" : "md:pl-12"}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-2 bg-slate-100 rounded" />
                  <div className="w-1 h-1 rounded-full bg-slate-100" />
                  <div className="w-20 h-2 bg-slate-100 rounded" />
                </div>
                <div className="h-8 bg-slate-100 rounded-lg w-3/4 mb-4" />
                <div className="space-y-2 mb-6">
                  <div className="h-3 bg-slate-50 rounded w-full" />
                  <div className="h-3 bg-slate-50 rounded w-5/6" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-3 bg-slate-100 rounded" />
                  <div className="w-16 h-3 bg-slate-50 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center text-slate-400">
            <BookOpen className="w-10 h-10 mx-auto mb-4 opacity-30" />
            <p className="font-bold">No articles found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2">
            {filtered.map((post, i) => (
              <PostRow 
                key={post._id} 
                post={post} 
                index={i} 
                className={i % 2 === 0 ? "md:border-r md:border-slate-200 md:pr-12" : "md:pl-12"}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

/* ─── Single editorial text entry ─── */
function PostRow({ post, index, className }: {
  post: BlogPost; index: number; className?: string;
}) {
  const slug = post.slug || slugify(post.title);
  return (
    <Link href={`/blog/${slug}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: index * 0.06 }}
        className={`group cursor-pointer py-12 border-b border-slate-200 ${className}`}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[10px] font-black uppercase tracking-[0.35em] text-brand-600">
            {post.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{post.date}</span>
        </div>

        <h3 className="text-2xl font-black text-brand-950 leading-tight mb-3 group-hover:text-brand-600 transition-colors duration-250 line-clamp-2 min-h-[4rem]">
          {post.title}
        </h3>

        <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3 min-h-[4.5rem]">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 font-black text-brand-600 group-hover:gap-2.5 transition-all">
            Read Article <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
        </div>
      </motion.div>
    </Link>
  );
}
