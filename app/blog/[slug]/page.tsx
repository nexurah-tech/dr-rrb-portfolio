import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronLeft, Calendar, Activity, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserDoctor } from '@fortawesome/free-solid-svg-icons';
import BlogProgressHelperClient from './BlogProgressHelperClient';
import connectDB from '@/lib/db';
import BlogPost from '@/lib/models/BlogPost';
import { slugify } from '@/lib/utils';
import { generateSeoMetadata, getSiteUrl } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPostBySlug(slug: string) {
  await connectDB();
  // 1. Try finding by slug field
  let post = await BlogPost.findOne({ slug, published: true }).lean();
  if (post) return post;

  // 2. Fallback: find all published posts and slugify their titles in memory
  const allPosts = await BlogPost.find({ published: true }).lean();
  post = allPosts.find((p: any) => slugify(p.title) === slug) || null;
  return post;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return {
      title: 'Article Not Found | Dr. RajaRajan Balasubramanian',
    };
  }

  const defaultMeta: Metadata = {
    title: `${post.title} | Dr. RRB Pain Care Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { url: `/blog/${slug}`, type: 'article' },
  };

  return generateSeoMetadata({ path: `/blog/${slug}`, defaultMetadata: defaultMeta });
}

export async function generateStaticParams() {
  try {
    await connectDB();
    const posts = await BlogPost.find({ published: true }).lean();
    return posts.map((p: any) => ({
      slug: p.slug || slugify(p.title),
    }));
  } catch (e) {
    console.error('Failed to generate static params for blog:', e);
    return [];
  }
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const accentColor = post.accentColor || '#0F52BA';

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: `${siteUrl}/blog/${slug}`,
    datePublished: post.date || post.createdAt,
    author: {
      '@type': 'Person',
      name: 'Dr. RajaRajan Balasubramanian',
      jobTitle: 'Interventional Pain Specialist',
      worksFor: {
        '@type': 'MedicalClinic',
        name: 'Dr. RRB Pain Care',
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Dr. RRB Pain Care',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/logo-3.jpeg`,
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-jakarta relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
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
              <div 
                className="article-body text-slate-700 leading-relaxed text-base space-y-4"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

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
              <div className="bg-[#0a2850] border-t-4 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group"
                style={{ borderTopColor: accentColor }}>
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

      <style>{`
        .article-body h1 { font-size: 1.75rem; font-weight: 800; margin: 1.5rem 0 0.75rem; color: #0a2850; line-height: 1.2; }
        .article-body h2 { font-size: 1.4rem; font-weight: 700; margin: 1.3rem 0 0.6rem; color: #0a2850; line-height: 1.25; }
        .article-body h3 { font-size: 1.2rem; font-weight: 600; margin: 1.1rem 0 0.5rem; color: #0a2850; line-height: 1.3; }
        .article-body p { margin: 0.8rem 0; line-height: 1.7; color: #475569; }
        .article-body ul { list-style: disc; padding-left: 1.5rem; margin: 0.8rem 0; }
        .article-body ol { list-style: decimal; padding-left: 1.5rem; margin: 0.8rem 0; }
        .article-body blockquote { border-left: 4px solid #0F52BA; padding-left: 1rem; color: #64748b; font-style: italic; margin: 1rem 0; background: #f8fafc; padding: 0.75rem 1rem; border-radius: 0 0.5rem 0.5rem 0; }
        .article-body strong { color: #0a2850; font-weight: 700; }
        .article-body img { max-width: 100%; height: auto; border-radius: 1rem; margin: 1.5rem 0; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .article-body a { color: #0F52BA; text-decoration: underline; font-weight: 600; }
      `}</style>
    </main>
  );
}
