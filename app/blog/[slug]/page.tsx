import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Calendar, Activity, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import blogPostsData from '@/lib/data/blog-posts.json';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowRight, faExclamationTriangle, faCircleCheck, faUserDoctor 
} from '@fortawesome/free-solid-svg-icons';
import BlogProgressHelperClient from './BlogProgressHelperClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: 'Article Not Found | Dr. RajaRajan Balasubramanian',
    };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { url: `/blog/${slug}`, type: 'article' },
  };
}

export async function generateStaticParams() {
  return blogPostsData.map((p) => ({
    slug: p.slug,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50 font-jakarta flex flex-col items-center justify-center p-4">
        <Navbar variant="solid" />
        <div className="text-center pt-20">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Article Not Found</h1>
          <Link 
            href="/blog" 
            className="text-[#0F52BA] hover:underline flex items-center justify-center gap-2 font-bold"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Journal
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-jakarta relative">
      <Navbar variant="solid" />

      {/* Reading Progress Indicator */}
      <BlogProgressHelperClient />

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-[#0a2850] text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0F52BA] rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-blue-400 rounded-full blur-[60px] opacity-10 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-[#FFFF99]/80 hover:text-[#FFFF99] transition-all mb-6 text-[10px] font-black uppercase tracking-[0.3em] group"
          >
            <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:-translate-x-1 transition-all">
              <ChevronLeft className="w-3.5 h-3.5" />
            </div>
            Back to Journal
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-[#FFFF99] mb-4">
            <BookOpen className="w-3.5 h-3.5" /> {post.category}
          </span>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-[1.1] mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-blue-100/70 font-semibold border-t border-white/10 pt-4">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Activity className="w-4 h-4" /> {post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative z-20 -mt-4 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Article Body */}
            <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.015)] space-y-5">
              {/* Feature Image */}
              <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden mb-8 border border-slate-100">
                <Image 
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                {post.content.map((para, idx) => {
                  let cleanTextStr = para.trim();

                  // 👉 Guideline block
                  if (cleanTextStr.startsWith('👉')) {
                    cleanTextStr = cleanTextStr.replace(/^👉\s*/, '');
                    return (
                      <div 
                        key={idx} 
                        className="my-5 p-5 bg-gradient-to-r from-blue-50/80 to-indigo-50/30 border-l-4 border-[#0F52BA] rounded-r-2xl shadow-[0_4px_20px_rgba(15,82,186,0.02)] flex gap-4 items-start"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100/80 flex items-center justify-center text-[#0F52BA] shrink-0 mt-0.5 shadow-sm">
                          <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-black uppercase tracking-wider text-[#0F52BA] mb-0.5">Key Insight</p>
                          <p className="text-sm sm:text-base leading-relaxed text-[#0a2850]/90 font-medium">{cleanTextStr}</p>
                        </div>
                      </div>
                    );
                  }

                  // ⚠️ Warning block
                  if (cleanTextStr.startsWith('⚠️')) {
                    cleanTextStr = cleanTextStr.replace(/^⚠️\s*/, '');
                    return (
                      <div 
                        key={idx} 
                        className="my-5 p-5 bg-gradient-to-r from-amber-50/80 to-yellow-50/30 border-l-4 border-amber-500 rounded-r-2xl shadow-[0_4px_20px_rgba(245,158,11,0.02)] flex gap-4 items-start"
                      >
                        <div className="w-8 h-8 rounded-lg bg-amber-100/80 flex items-center justify-center text-amber-600 shrink-0 mt-0.5 shadow-sm">
                          <FontAwesomeIcon icon={faExclamationTriangle} className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-black uppercase tracking-wider text-amber-700 mb-0.5">Important Warning</p>
                          <p className="text-sm sm:text-base leading-relaxed text-amber-950/90 font-semibold">{cleanTextStr}</p>
                        </div>
                      </div>
                    );
                  }

                  // Bullets
                  const isBullet = cleanTextStr.startsWith('•') || cleanTextStr.startsWith('-');
                  if (isBullet) {
                    return (
                      <div 
                        key={idx} 
                        className="flex gap-3 text-sm sm:text-base text-slate-700 bg-slate-50/60 hover:bg-blue-50/20 border border-slate-100/80 hover:border-blue-100/50 p-4 rounded-xl transition-all duration-300 group"
                      >
                        <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0F52BA] shrink-0 mt-0.5 group-hover:bg-[#0F52BA] group-hover:text-white transition-colors duration-300">
                          <FontAwesomeIcon icon={faCircleCheck} className="w-2.5 h-2.5" />
                        </div>
                        <span className="leading-relaxed font-medium">{cleanTextStr.replace(/^[•-]\s*/, '')}</span>
                      </div>
                    );
                  }

                  // H2 Header
                  const isHeader = cleanTextStr.length < 80 && cleanTextStr.endsWith(':');
                  if (isHeader) {
                    return (
                      <h2 
                        key={idx} 
                        className="text-lg sm:text-xl font-black text-[#0a2850] tracking-tight pt-4 pb-2 border-b border-slate-100 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-4 rounded-full bg-[#0F52BA]"></span>
                        {cleanTextStr.replace(/:$/, '')}
                      </h2>
                    );
                  }

                  return (
                    <p 
                      key={idx} 
                      className="text-sm sm:text-base leading-relaxed text-slate-600 font-medium"
                    >
                      {cleanTextStr}
                    </p>
                  );
                })}
              </div>

              {/* Author footer */}
              <div className="border-t border-slate-100 pt-8 mt-12 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="h-12 w-auto flex items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100 shadow-sm relative overflow-hidden shrink-0">
                   <Image 
                     src="/assets/Dr.RRB Logo.png" 
                     alt="Dr. RRB Logo" 
                     width={80}
                     height={30}
                     className="h-8 w-auto object-contain brightness-0" 
                   />
                </div>
                <div>
                  <p className="text-xs font-black text-[#0a2850]">Written by Dr. RajaRajan Balasubramanian</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-relaxed">MBBS, MD, DNB, FNB (Pain Medicine), FIPM, FIPP (WIP, USA), DABRM (USA)</p>
                </div>
              </div>
            </article>

            {/* Right Column: Sticky CTA Sidebar */}
            <aside className="lg:col-span-4 space-y-6 sticky top-24">
              <div className="bg-[#0a2850] border-t-4 border-[#FFFF99] rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 z-0">
                  <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-[#0F52BA] rounded-full blur-[50px] opacity-35"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-5 border border-white/20">
                    <FontAwesomeIcon icon={faUserDoctor} className="w-4 h-4 text-[#FFFF99]" />
                  </div>
                  <h3 className="text-lg font-black mb-2 leading-tight">Consult with Dr. RRB</h3>
                  <p className="text-blue-100/85 mb-6 text-xs font-semibold leading-relaxed">
                    Seek specialized interventional pain management advice for your condition.
                  </p>
                  <Link 
                    href="/appointments" 
                    className="block w-full text-center px-4 py-3.5 rounded-xl bg-[#FFFF99] text-[#0a2850] text-[10px] font-black uppercase tracking-widest hover:bg-white hover:shadow-[0_8px_20px_rgba(255,255,153,0.2)] transition-all duration-300"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>

              {/* Clinic details card */}
              <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0a2850] mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <span className="w-2 h-2 rounded-full bg-[#0F52BA]"></span>
                  Direct Contact
                </h4>
                <div className="space-y-2 text-xs font-bold text-slate-600">
                  <p><span className="text-[#0a2850]">Phone:</span> +91 96773 75851</p>
                  <p><span className="text-[#0a2850]">Email:</span> rajpaincare@gmail.com</p>
                  <p><span className="text-[#0a2850]">Hours:</span> Mon - Sat | 10 AM - 1 PM & 4 PM - 8 PM</p>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
}
