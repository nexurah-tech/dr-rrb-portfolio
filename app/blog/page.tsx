'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowUpRight, BookOpen, X } from 'lucide-react';
import Navbar from '@/components/Navbar';

interface BlogPost {
  _id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  accentColor: string;
  published: boolean;
}

/* ─── Article Modal ─── */
function ArticleModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [onClose]);


  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-brand-950/80 backdrop-blur-sm p-4 pt-16 overflow-y-auto"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl mb-12"
      >
        <div className="h-1.5" style={{ background: post.accentColor }} />
        <div className="p-8 sm:p-12">
          <div className="flex items-start justify-between gap-4 mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border"
              style={{ borderColor: post.accentColor + '60', color: post.accentColor, background: post.accentColor + '12' }}>
              {post.category}
            </span>
            <button onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors flex-shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-brand-950 leading-tight mb-4">{post.title}</h1>
          <p className="text-slate-500 text-base mb-5 leading-relaxed italic border-l-2 pl-4" style={{ borderColor: post.accentColor }}>{post.excerpt}</p>
          <div className="flex items-center gap-5 text-xs text-slate-400 font-medium pb-6 mb-6 border-b border-slate-100">
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
          </div>
          <div className="article-body text-slate-700 leading-relaxed text-base"
            dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Page ─── */
export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState<BlogPost | null>(null);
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

      {selected && <ArticleModal post={selected} onClose={() => setSelected(null)} />}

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
                onClick={() => setSelected(post)} 
                className={i % 2 === 0 ? "md:border-r md:border-slate-200 md:pr-12" : "md:pl-12"}
              />
            ))}
          </div>
        )}
      </section>

      <style>{`
        .article-body h1 { font-size: 1.75rem; font-weight: 800; margin: 1rem 0 0.5rem; color: #0a2850; }
        .article-body h2 { font-size: 1.3rem; font-weight: 700; margin: 0.9rem 0 0.4rem; color: #0a2850; }
        .article-body h3 { font-size: 1.1rem; font-weight: 600; margin: 0.75rem 0 0.35rem; color: #0a2850; }
        .article-body p { margin: 0.6rem 0; }
        .article-body ul { list-style: disc; padding-left: 1.5rem; margin: 0.5rem 0; }
        .article-body ol { list-style: decimal; padding-left: 1.5rem; margin: 0.5rem 0; }
        .article-body blockquote { border-left: 3px solid #0F52BA; padding-left: 1rem; color: #64748b; font-style: italic; margin: 0.75rem 0; }
        .article-body strong { color: #0a2850; }
        .article-body img { max-width: 100%; height: auto; border-radius: 1rem; margin: 1.5rem 0; }
        .article-body a { color: #0F52BA; text-decoration: underline; }
      `}</style>
    </main>
  );
}

/* ─── Single editorial text entry ─── */
function PostRow({ post, index, onClick, className }: {
  post: BlogPost; index: number; onClick: () => void; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      onClick={onClick}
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
  );
}


