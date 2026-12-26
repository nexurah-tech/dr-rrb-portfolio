# 08 — Developer Maintenance & Admin Dashboard SEO Guide

> **Audience**: Full-stack developers, DevOps engineers, and Digital Marketing administrators managing the Dr. RRB portfolio.

---

## 1. Codebase Architecture Quick Reference

The SEO system resides in the following core files:

| File Path | Role | Key Functions / Endpoints |
| :--- | :--- | :--- |
| `lib/models/SeoMetadata.ts` | MongoDB Mongoose Schema | Stores dynamic path-based SEO overrides |
| `lib/seo.ts` | Dynamic Metadata Resolution | `getSiteUrl()`, `fetchSeoMetadata()`, `generateSeoMetadata()` |
| `app/api/admin/seo/route.ts` | Admin CRUD API | `GET` (list), `POST` (upsert + revalidate), `DELETE` |
| `app/admin/dashboard/page.tsx` | Admin UI Panel | SEO tab with live title, description, canonical editor |
| `app/sitemap.ts` | Dynamic XML Sitemap | Crawls static routes, conditions, locations, and blog posts |
| `app/robots.ts` | Robots Directives | Controls Googlebot, Bingbot, and AI crawlers |
| `lib/data/locations.json` | Programmatic Local Pages | 7 South Chennai / GST Road locations |
| `lib/data/conditions.json` | Medical Conditions Data | 23 treated chronic pain conditions |

---

## 2. Managing Metadata via the Admin Panel

Non-developers can manage SEO directly without writing code or redeploying:

```text
Admin Workflow:
1. Log in to https://drrrbpaincare.com/admin
2. Navigate to "SEO Manager" in the navigation tabs.
3. Click "Add Custom SEO" or edit an existing path (e.g., /locations/tambaram).
4. Enter:
   - Target Path: /locations/tambaram
   - Meta Title: Pain Specialist Near Tambaram | Dr. RRB GST Road
   - Meta Description: Looking for a pain specialist near Tambaram? ...
   - Canonical URL: https://drrrbpaincare.com/locations/tambaram
   - OpenGraph Image: /assets/tambaram-og.jpg
5. Click "Save Changes".
```

### Behind the Scenes:
- The POST request updates the MongoDB document in `SeoMetadata`.
- Next.js immediately executes:
  ```typescript
  revalidatePath(cleanPath);
  revalidatePath('/sitemap.xml');
  ```
- The Next.js edge CDN cache is invalidated, and the new metadata is served to Googlebot on the very next visit.

---

## 3. Adding a New Medical Condition

To introduce a new condition (e.g., `Trigeminal Neuralgia`):

1. **Add to Data File** (`lib/data/conditions.json`):
   ```json
   {
     "title": "TRIGEMINAL NEURALGIA",
     "category": "Facial & Head Pain",
     "description": "Severe, shooting facial nerve pain...",
     "symptoms": ["Electric shock sensations in face", "Triggered by chewing or touch"],
     "treatment": ["Gasserian Ganglion Radiofrequency Ablation", "Sphenopalatine Block"]
   }
   ```
2. **Automatic Route Generation**:
   Next.js App Router (`app/conditions-treated/[slug]/page.tsx`) automatically creates the route `/conditions-treated/trigeminal-neuralgia`.
3. **Automatic Sitemap Inclusion**:
   `app/sitemap.ts` imports `conditions.json`, computes the slug, and includes it with `priority: 0.8` on the next build or revalidation.
4. **Structured Data Injection**:
   The page automatically renders `MedicalCondition` and `FAQPage` JSON-LD schemas.

---

## 4. Adding a New Catchment Location

To add a new suburb (e.g., `Maraimalai Nagar`):

1. **Add to Location Data** (`lib/data/locations.json`):
   ```json
   {
     "slug": "maraimalai-nagar",
     "name": "Maraimalai Nagar",
     "metaTitle": "Pain Specialist in Maraimalai Nagar | Dr. RRB Pain Care",
     "metaDescription": "Specialized non-surgical pain treatments in Maraimalai Nagar for back, neck and joint pain...",
     "commuteInfo": {
       "time": "5–8 Mins",
       "route": "GST Road Northbound",
       "distance": "4 km",
       "parking": "On-site Parking Available"
     },
     "hero": {
       "h1": "Pain Management Specialist in Maraimalai Nagar — Dr. RRB Pain Care",
       "subheadline": "Providing advanced non-surgical spine and pain care minutes away from the industrial and residential belt."
     }
   }
   ```
2. **Page Live Instantly**:
   The route `/locations/maraimalai-nagar` renders with localized commute instructions and deep condition links.
3. **Sitemap Updated**:
   `app/sitemap.ts` picks up the new location automatically.

---

## 5. Automated Health Checks & Validation Script

Run this command locally or in CI/CD pipelines to verify SEO endpoints before production releases:

```bash
# Verify Sitemap returns valid XML
curl -I https://drrrbpaincare.com/sitemap.xml

# Verify Robots.txt
curl https://drrrbpaincare.com/robots.txt

# Inspect Canonical Tag for Home
curl -s https://drrrbpaincare.com | grep -i 'rel="canonical"'
```
