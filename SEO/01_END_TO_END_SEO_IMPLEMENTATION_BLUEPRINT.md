# 01 — End-to-End Technical SEO Implementation Blueprint

> **Website**: `https://drrrbpaincare.com`  
> **Framework**: Next.js 15+ App Router, Node.js 20+, MongoDB, Mongoose, Vercel

---

## 1. Architectural Overview

The SEO implementation for Dr. RRB Pain Care is engineered as a **hybrid multi-layer system**:

```text
┌─────────────────────────────────────────────────────────────┐
│                    Search Engines / AI Bots                 │
│         (Googlebot, Bingbot, GPTBot, PerplexityBot)          │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Next.js App Router Layer                  │
│       - Server-Side Rendering (SSR) & Static Generation      │
│       - generateMetadata() with Dynamic Pre-rendering       │
│       - Native JSON-LD Structured Data Schema Insertion     │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│               Dynamic Database SEO Layer (MongoDB)          │
│       - Collection: SeoMetadata                             │
│       - Real-time Admin Dashboard Override (/admin/dashboard)│
│       - Instant Cache Invalidation: revalidatePath()        │
└─────────────────────────────────────────────────────────────┘
```

### Why This Hybrid Architecture?
1. **Developer Agility & Fallback**: Default metadata and schemas are hardcoded in Next.js Server Components, ensuring pages never ship without optimized titles, descriptions, and canonicals.
2. **Marketing Autonomy**: The marketing/SEO team can update page titles, descriptions, social preview images, and robot directives directly through the web UI without filing developer tickets or triggering full CI/CD builds.
3. **Instant Cache Revalidation**: Any change in the dashboard triggers Next.js `revalidatePath()`, updating the edge CDN cache within milliseconds.

---

## 2. Domain & URL Architecture

### 2.1 Custom Domain Migration (Critical)
The website must run on the dedicated branded domain:
- **Canonical Domain**: `https://drrrbpaincare.com`
- **Secondary Domain (if registered)**: `https://drrajarajanbalasubramanian.com` (301 permanently redirecting to primary)
- **Vercel Default Subdomain**: `dr-rrb-portfolio.vercel.app` must have canonical headers and 301 redirects pointing to `https://drrrbpaincare.com`.

### 2.2 Canonical Tag Enforcement
In Next.js, canonical tags are set using the `metadata.alternates.canonical` property in `lib/seo.ts`.

Rules:
- Strictly lowercase URLs (`/conditions-treated/sciatica`, never `/Conditions-Treated/Sciatica`).
- No trailing slashes (`/locations/tambaram`, not `/locations/tambaram/`).
- Force HTTPS on all endpoints.
- Self-referencing canonicals on all canonical pages to prevent duplicate content indexing from query parameters (`?fbclid=...`, `?utm_source=...`).

---

## 3. Dynamic Metadata Resolution (`lib/seo.ts`)

Every public route in the application utilizes `generateSeoMetadata`:

```typescript
import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMeta: Metadata = {
    title: 'Best Interventional Pain Specialist in Chennai | Dr. RajaRajan Balasubramanian',
    description: "India's first FIPP & DABRM dual board-certified pain specialist...",
    keywords: ['pain specialist Chennai', 'interventional pain Chennai', 'back pain treatment Chennai'],
  };

  return await generateSeoMetadata({
    path: '/',
    defaultMetadata: defaultMeta,
  });
}
```

### How `generateSeoMetadata` Operates:
1. Resolves clean canonical URL from `NEXT_PUBLIC_SITE_URL` (fallback to `https://drrrbpaincare.com`).
2. Checks MongoDB `SeoMetadata` collection for path override.
3. If an override exists: merges custom title, description, keywords, OpenGraph image, Twitter card, and robot tags.
4. If no override exists: serves optimized developer defaults.
5. Emits compliant OpenGraph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) and Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) meta tags.

---

## 4. Dynamic XML Sitemap Engine (`app/sitemap.ts`)

The sitemap dynamically crawls four distinct data sources upon request or revalidation:

```text
app/sitemap.ts
├── 1. Static Core Routes (/, /experience, /education, /conditions-treated, /appointments, /blog, /privacy-policy, /terms)
├── 2. Conditions Treated Dynamic Routes (/conditions-treated/[slug]) -> pulled from lib/data/conditions.json (23 conditions)
├── 3. Location Catchment Routes (/locations/[slug]) -> pulled from lib/data/locations.json (7 locations)
└── 4. Blog Post Dynamic Routes (/blog/[slug]) -> pulled directly from MongoDB BlogPost where published === true
```

### Route Priorities & Change Frequencies:
| URL Pattern | Change Frequency | Priority | Justification |
| :--- | :--- | :--- | :--- |
| `/` (Homepage) | weekly | 1.0 | Primary brand & regional hub |
| `/conditions-treated` | weekly | 0.9 | High-intent category page |
| `/appointments` | monthly | 0.9 | Primary conversion goal |
| `/conditions-treated/[slug]` | weekly | 0.8 | Targeted medical condition pages |
| `/locations/[slug]` | weekly | 0.8 | Local area target landing pages |
| `/blog` | weekly | 0.8 | Editorial content hub |
| `/experience`, `/education` | monthly | 0.7 - 0.8 | E-E-A-T credentials & trust signals |
| `/blog/[slug]` | monthly | 0.7 | Informational long-tail articles |
| `/privacy-policy`, `/terms` | yearly | 0.3 | Legal compliance pages |

---

## 5. Search Engine & AI Crawler Directives (`app/robots.ts`)

`app/robots.ts` establishes crawl boundaries:

```typescript
import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/',
          '/blog-admin',
          '/blog-admin/',
          '/api/',
          '/_next/',
          '/private/',
        ],
      },
      // Allow AI crawlers for AEO / GEO citations
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'],
        allow: [
          '/',
          '/conditions-treated/',
          '/locations/',
          '/experience',
          '/education',
          '/blog/',
        ],
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
```

---

## 6. HTTP Security Headers & Technical Compliance

As identified in the technical audit, search engines demote insecure websites. Configure the following headers in `next.config.js`:

```javascript
// next.config.js
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(self)',
  },
];

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};
```

---

## 7. Core Web Vitals & Performance Engineering

Mobile devices generate **70%+ of medical healthcare traffic** in Chennai. Google strictly measures Core Web Vitals (CWV) for mobile rankings:

### 7.1 Largest Contentful Paint (LCP) Fixes (< 2.5s Target)
- **Problem**: The hero section animated statistics counters previously rendered at 0 on initial load, delaying perceived paint.
- **Solution**:
  1. Render static fallback numbers (`15+ Years`, `5,000+ Patients`, `3,500+ Procedures`) directly in server HTML.
  2. Apply `priority` and `loading="eager"` to the hero doctor portrait and clinic badge.
  3. Preload primary heading fonts via `next/font/google` (`display: 'swap'`).

### 7.2 Cumulative Layout Shift (CLS) Fixes (< 0.1 Target)
- Explicitly declare `width` and `height` (or `aspect-ratio`) on all Lottie animations, hero portraits, and icons.
- Avoid dynamic banner insertion above the fold that pushes navigation down during hydration.

### 7.3 Interaction to Next Paint (INP) (< 200ms Target)
- Ensure Lenis smooth scroll runs off the main thread and decouples from heavy DOM mutations.
- Defer non-critical analytics (Google Tag Manager, Meta Pixel) until after the first contentful paint.

---

## 8. Verification & Deployment Checklist

Before announcing production readiness:
- [ ] Verify `https://drrrbpaincare.com/sitemap.xml` returns HTTP 200 with all valid URLs.
- [ ] Verify `https://drrrbpaincare.com/robots.txt` points to the correct sitemap.
- [ ] Submit sitemap URL to **Google Search Console** and **Bing Webmaster Tools**.
- [ ] Test Homepage and Condition Pages on **Google Rich Results Test** for schema validation.
- [ ] Check mobile usability and Lighthouse scores (target: Performance > 85, SEO: 100).
- [ ] Verify WhatsApp CTA button and Click-to-Call telephone buttons trigger mobile actions properly.
