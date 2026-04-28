'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Activity, ArrowUpRight, Presentation } from 'lucide-react';
import Navbar from '@/components/Navbar';

const BLOG_POSTS = [
  {
    category: 'Innovation',
    title: 'The Future of Interventional Pain Management: Beyond Medication',
    excerpt: 'Exploring how minimally invasive procedures are revolutionising the way we treat chronic back and neck pain.',
    image: '/images/blog_pain_management.png',
    date: 'Mar 15, 2024',
    readTime: '5 min read'
  },
  {
    category: 'Patient Care',
    title: 'Understanding Regenerative Medicine: PRP and Growth Factors',
    excerpt: 'Detailed insights into how regenerative therapies help the body heal naturally without extensive surgery.',
    image: '/images/blog_regenerative.png',
    date: 'May 28, 2024',
    readTime: '7 min read'
  },
  {
    category: 'Therapy',
    title: 'Holistic Approaches to Chronic Pain Management',
    excerpt: 'Combining clinical expertise with lifestyle adjustments to achieve long-term relief and improved mobility.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    date: 'Jan 12, 2025',
    readTime: '4 min read'
  }
] as const;

const BlogCard = ({ post, index }: { post: typeof BLOG_POSTS[number], index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
  >
    <div className="relative h-56 overflow-hidden">
      <Image
        src={post.image}
        alt={post.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
    <div className="p-6 flex flex-col flex-1">
      <div className="flex items-center gap-4 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <span className="flex items-center gap-1"><Calendar className="size-3" /> {post.date}</span>
        <span className="flex items-center gap-1"><Activity className="size-3" /> {post.readTime}</span>
      </div>
      <h3 className="text-lg font-black text-brand-950 mb-3 group-hover:text-brand-600 transition-colors leading-tight tracking-tight">
        {post.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
        {post.excerpt}
      </p>
      <button className="flex items-center gap-2 text-brand-600 text-[11px] font-black uppercase tracking-widest group/btn">
        Read Article
        <ArrowUpRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </button>
    </div>
  </motion.div>
);

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar variant="solid" />
      
      <section
        id="blog"
        className="relative overflow-hidden bg-white py-16 lg:py-24 border-t border-slate-50 pt-28 sm:pt-36"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-[0.03] pointer-events-none">
          <div className="absolute top-1/2 left-0 w-96 h-96 border border-brand-500 rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 w-80 h-80 border border-brand-500 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-2xl">
              <span className="mb-3 inline-flex items-center gap-2.5 font-heading text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">
                <Presentation className="size-3" strokeWidth={2.5} />
                Medical Insights
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-950 leading-none">
                Clinical <span className="text-brand-600">Journal</span>
              </h1>
              <p className="mt-4 text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
                Exploring the latest advancements in pain medicine, patient case studies, and practical health advice.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {BLOG_POSTS.map((post, idx) => (
              <BlogCard key={post.title} post={post} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
