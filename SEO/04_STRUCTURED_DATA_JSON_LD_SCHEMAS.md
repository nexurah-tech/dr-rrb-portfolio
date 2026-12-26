# 04 — Structured Data & JSON-LD Schema Specifications

> **Target Standard**: Schema.org Medical & Health Vocabulary, Google Search Central Rich Results Guidelines  
> **Format**: JSON-LD (`application/ld+json`) injected into Next.js Server Component heads.

---

## 1. Schema Architecture Overview

Structured data provides search engines and AI models with a machine-readable representation of Dr. RRB's medical credentials, clinic location, treatments, and scientific articles:

```text
Global Layout (app/layout.tsx)
  ├── 1. MedicalClinic / MedicalBusiness Schema (Clinic NAP, geo coordinates, hours)
  └── 2. Physician Schema (Dr. RRB credentials: FIPP, DABRM, specialties)

Condition Pages (app/conditions-treated/[slug]/page.tsx)
  ├── 3. MedicalWebPage & MedicalCondition Schema (Symptoms, causes, treatments)
  ├── 4. FAQPage Schema (Feeds Featured Snippets & AI Overviews)
  └── 5. BreadcrumbList Schema (SERP breadcrumb navigation)

Location Pages (app/locations/[slug]/page.tsx)
  ├── 6. LocalBusiness / MedicalClinic Sub-location Schema
  └── 7. BreadcrumbList Schema

Blog Posts (app/blog/[slug]/page.tsx)
  ├── 8. MedicalScholarlyArticle / BlogPosting Schema (E-E-A-T author attribution)
  └── 9. FAQPage Schema
```

---

## 2. Production Schema Templates

### 2.1 Physician & MedicalClinic Master Schema (Global / Homepage)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physician",
      "@id": "https://drrrbpaincare.com/#physician",
      "name": "Dr. RajaRajan Balasubramanian",
      "jobTitle": "Interventional Pain & Spine Specialist",
      "image": "https://drrrbpaincare.com/assets/dr-rajarajan-profile.jpg",
      "telephone": "+91-XXXXXXXXXX",
      "url": "https://drrrbpaincare.com",
      "medicalSpecialty": [
        "PainMedicine",
        "Anesthesia",
        "InterventionalPainMedicine"
      ],
      "knowsAbout": [
        "Interventional Pain Medicine",
        "Spine Injections",
        "Radiofrequency Ablation",
        "Regenerative Medicine",
        "PRP Therapy",
        "Sciatica Treatment",
        "Knee Osteoarthritis Non-Surgical Treatment"
      ],
      "alumniOf": [
        {
          "@type": "EducationalOrganization",
          "name": "World Institute of Pain (FIPP USA)"
        },
        {
          "@type": "EducationalOrganization",
          "name": "American Board of Regenerative Medicine (DABRM USA)"
        },
        {
          "@type": "EducationalOrganization",
          "name": "National Board of Examinations (FNB Pain Medicine)"
        }
      ],
      "worksFor": {
        "@id": "https://drrrbpaincare.com/#clinic"
      }
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://drrrbpaincare.com/#clinic",
      "name": "Dr. RRB Pain Care",
      "legalName": "Dr. RajaRajan Balasubramanian Pain Care Clinic",
      "url": "https://drrrbpaincare.com",
      "logo": "https://drrrbpaincare.com/assets/Dr.RRB%20Logo.png",
      "image": "https://drrrbpaincare.com/assets/clinic-exterior.jpg",
      "telephone": "+91-XXXXXXXXXX",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "GST Road, Near Railway Station",
        "addressLocality": "Singaperumal Koil",
        "addressRegion": "Tamil Nadu",
        "postalCode": "603204",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 12.7667,
        "longitude": 80.0033
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "09:00",
          "closes": "19:00"
        }
      ],
      "areaServed": [
        "Singaperumal Koil",
        "Maraimalai Nagar",
        "Tambaram",
        "Kattankulathur",
        "Guduvancheri",
        "Oragadam",
        "Mahindra World City",
        "Chengalpattu",
        "South Chennai"
      ],
      "availableService": [
        {
          "@type": "MedicalTherapy",
          "name": "Radiofrequency Ablation (RFA)"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Platelet-Rich Plasma (PRP) Therapy"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Epidural Steroid Injections"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Ultrasound-Guided Nerve Blocks"
        }
      ]
    }
  ]
}
```

---

### 2.2 MedicalCondition Schema (for Condition Pages)

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalCondition",
  "name": "Sciatica",
  "alternateName": "Lumbar Radiculopathy",
  "code": {
    "@type": "MedicalCode",
    "code": "M54.3",
    "codingSystem": "ICD-10"
  },
  "associatedAnatomy": {
    "@type": "AnatomicalStructure",
    "name": "Sciatic Nerve & Lumbar Spine"
  },
  "possibleTreatment": [
    {
      "@type": "MedicalProcedure",
      "name": "Transforaminal Epidural Injection"
    },
    {
      "@type": "MedicalProcedure",
      "name": "Pulsed Radiofrequency of Dorsal Root Ganglion"
    }
  ],
  "signOrSymptom": [
    {
      "@type": "MedicalSignOrSymptom",
      "name": "Radiating pain from lower back down the leg"
    },
    {
      "@type": "MedicalSignOrSymptom",
      "name": "Numbness, tingling or burning sensation in calf or foot"
    }
  ]
}
```

---

### 2.3 FAQPage Schema (for Featured Snippets & AI Overviews)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can sciatica be cured without surgery in Chennai?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Over 90% of sciatica and disc herniation cases do not require open spine surgery. Dr. RajaRajan Balasubramanian uses targeted, image-guided interventional procedures such as transforaminal epidural steroid injections and pulsed radiofrequency to resolve nerve inflammation with minimal downtime."
      }
    },
    {
      "@type": "Question",
      "name": "How does Dr. RRB treat severe knee arthritis without knee replacement?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dr. RRB specializes in advanced regenerative medicine (PRP therapy) and genicular nerve radiofrequency ablation. These outpatient procedures significantly reduce joint pain, improve mobility, and can postpone or eliminate the need for total knee replacement surgery."
      }
    },
    {
      "@type": "Question",
      "name": "Are interventional pain injections painful?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Interventional pain procedures are performed under local anesthesia with precision guidance (ultrasound or fluoroscopy). Most patients report only mild pressure or minimal discomfort during the 15-minute procedure."
      }
    }
  ]
}
```

---

### 2.4 BreadcrumbList Schema

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://drrrbpaincare.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Conditions Treated",
      "item": "https://drrrbpaincare.com/conditions-treated"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Sciatica",
      "item": "https://drrrbpaincare.com/conditions-treated/sciatica"
    }
  ]
}
```

---

## 3. Next.js Implementation Recipe

Create a reusable component `components/seo/JsonLd.tsx`:

```tsx
// components/seo/JsonLd.tsx
export default function JsonLd({ schema }: { schema: Record<string, any> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

In any Server Component (e.g., `app/conditions-treated/[slug]/page.tsx`):

```tsx
import JsonLd from '@/components/seo/JsonLd';

export default async function ConditionDetailPage({ params }: { params: { slug: string } }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [ /* questions */ ]
  };

  return (
    <main>
      <JsonLd schema={faqSchema} />
      {/* Page content */}
    </main>
  );
}
```
