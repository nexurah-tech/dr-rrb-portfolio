# Blog Dashboard — SEO Team Guide

**Project:** Dr. RRB Portfolio (drrrbpaincare.com)
**Audience:** SEO & content team publishing blog articles
**Last updated:** 2026-06-19
**Companion docs:** `docs/Keyword Report DrRRB.docx.txt`, `docs/SEO Audit Report DrRRB.docx.txt`, `docs/Blog-Dashboard-KT.md` (technical)

> **Read §6 (Platform SEO Limitations) first.** Some standard SEO levers (per-article URLs, meta descriptions, image alt text) are **not yet available** in the current dashboard. Work within what you control today, and use §7 to request the missing pieces from the dev team.

---

## 1. What This Tool Does

The blog has two surfaces:

- **Public blog** — `https://drrrbpaincare.com/blog` — visitors browse and read articles.
- **Admin dashboard** — `/blog-admin` — where you write and publish articles (passkey-protected).

Articles are written in a rich-text editor (like Word), can include images, and are published instantly.

---

## 2. Getting In

1. Go to `/blog-admin`.
2. Enter the **admin passkey** (ask the project owner; do not share it externally).
3. You'll land on the dashboard listing existing posts. Click **Create Post** to start, or **Edit** on an existing one.

> Each time you **save/publish or delete**, you'll be asked for the passkey again — this is normal (a security confirmation).

---

## 3. Publishing an SEO-Optimized Article — Step by Step

Each field and how to use it for SEO:

| Field | What it is | SEO guidance |
| --- | --- | --- |
| **Article Title** | The headline shown on the blog and as the bold heading. | Put the **primary keyword near the front**. Keep it ~50–60 characters, compelling and specific. One clear topic per article. Example: *"Minimally Invasive Pain Management: Options Beyond Surgery"*. |
| **Focus Area** (category) | Groups the article (Innovation, Patient Care, Therapy, Research, Lifestyle, News, or **Others** for a custom one). | Pick **one consistent** category per topic cluster. Don't invent a new "Others" value if an existing one fits — consistency helps topical grouping. |
| **Executive Summary** (excerpt) | 1–3 sentence summary shown on the blog index. | Treat this as your **search snippet**. Write 120–160 characters, include the primary keyword naturally, and make it a clear value proposition. This is the closest thing to a meta description the tool currently offers. |
| **Publication Date** | Display date (free text, e.g. "Jun 19, 2026"). | Use a real, recent date in a consistent format. Fresh dates signal recency. |
| **Read Duration** | e.g. "6 min read". | Cosmetic; keep it honest (~200 words/min). |
| **Thematic Accent** | Card/border color. | Visual only — no SEO impact. |
| **Visibility** | Published vs Draft. | Keep as **Draft** until the article passes the §5 checklist, then switch to **Published**. Drafts stay safe in the dashboard under the **Drafts** filter, and you can flip a card live/draft anytime with the **eye toggle**. |
| **Article Body** | The full content (rich-text editor). | This is where most on-page SEO happens — see §4. |

When done: click **Publish** (top right) → confirm passkey. To review before going live, use **Preview**.

---

## 4. Writing the Article Body for SEO

The editor toolbar supports headings, bold/italic, lists, quotes, links, and images.

**Structure & headings**
- Use **Heading 2 / Heading 3** (from the "Paragraph" dropdown) to break content into scannable sections with keyword-relevant subheadings.
- ⚠️ **Do not use multiple Heading 1s.** The article title already acts as the main heading. Inside the body, start sections at **Heading 2**. (Avoid H1 in the body entirely.)
- Keep paragraphs short (2–4 sentences). Use **bullet/numbered lists** for steps, symptoms, options.

**Keywords & content**
- Target the keywords from `docs/Keyword Report DrRRB.docx.txt`. Use the **primary keyword** in the title, the first paragraph, at least one H2, and naturally throughout.
- Add related/secondary terms and synonyms — write for humans first, search engines second.
- Aim for genuinely useful, medically accurate depth (Dr. RRB to review clinical claims). Thin content ranks poorly.

**Links** (use the **Link** button)
- **Internal links:** link to other relevant site pages (services, conditions, contact) — helps users and crawlers. Use descriptive anchor text (e.g. "interventional pain procedures"), not "click here".
- **External links:** cite reputable medical sources where helpful. The tool sets them to open in a new tab with `rel="noopener noreferrer"`.
- Pasted URLs auto-convert to clickable links.

**Images** (use the **Image** button)
- Compress before uploading (aim < 200 KB where possible; max allowed is 10 MB). Formats: JPG/PNG/WebP/GIF/AVIF. **WebP** is preferred for size.
- Use a **descriptive file name before uploading** (e.g. `prp-injection-knee.webp`, not `IMG_2931.jpg`) — the file name is the only descriptive signal the tool currently captures.
- ⚠️ **Alt text is not yet supported** in the editor (uploaded images get an empty `alt`). This is an accessibility/SEO gap — see §6/§7. Until fixed, keep meaningful captions in the surrounding text.

---

## 5. Pre-Publish SEO Checklist

Before flipping Visibility to **Published**:

- [ ] Title has the primary keyword near the front, ~50–60 chars, one clear topic.
- [ ] Executive Summary reads like a 120–160 char meta description with the keyword.
- [ ] Body opens with the primary keyword in the first paragraph.
- [ ] Sections use H2/H3 (no H1 in the body); logical hierarchy.
- [ ] At least 1–2 **internal links** with descriptive anchor text.
- [ ] Images compressed, sensibly named, relevant.
- [ ] Content is accurate, original, and genuinely helpful (clinical review done if needed).
- [ ] Correct Focus Area chosen (reuse existing categories).
- [ ] Proofread (spelling/grammar) via **Preview**.

---

## 6. Platform SEO Limitations (Important — Know These)

The current dashboard does **not** yet support several standard SEO features. The SEO team cannot fix these from the dashboard; they require development work (see §7).

1. **No unique URL per article.** Articles open in a **pop-up (modal)** on `/blog` — there is no dedicated page like `/blog/minimally-invasive-pain-management`. **Consequence:** individual articles are **not directly indexable or linkable** by Google, can't earn their own rankings/backlinks, and can't be shared as their own link. *This is the single biggest SEO limitation.*
2. **No per-article meta title / meta description / canonical.** Search snippets and social previews can't be controlled per post.
3. **No Open Graph / Twitter card data per article** — link shares won't show a custom title/image/description.
4. **No image alt text field** — uploaded images have empty `alt` (hurts image SEO and accessibility/WCAG).
5. **Client-side rendered list** — the blog content loads via JavaScript after page load, which is weaker for crawling than server-rendered HTML.
6. **No structured data** (e.g. `Article`/`BlogPosting` schema.org JSON-LD) — no rich-result eligibility.
7. **No XML sitemap entries for posts** (since posts have no URLs) and no automatic internal-linking.

> **Drafts now work:** you can save unpublished drafts, find them under the **Drafts** filter, and publish/unpublish from each card. Use this to stage and review content before it goes live.

---

## 7. Recommended Dev Requests (Prioritized)

To make the blog genuinely SEO-capable, request these from the development team, in order:

1. **Individual article pages with clean, slug-based URLs** (e.g. `/blog/[slug]`), server-rendered. *Highest impact — unlocks everything below.*
2. **Per-article SEO fields:** meta title, meta description, URL slug, and **image alt text**.
3. **`BlogPosting` structured data (JSON-LD)** on each article page (headline, author = Dr. RajaRajan Balasubramanian, datePublished, image).
4. **Open Graph + Twitter card tags** per article.
5. **Dynamic XML sitemap** including all published article URLs, submitted to Google Search Console.
6. **Server-side rendering / static generation** of the blog list and articles.

> Reference the findings in `docs/SEO Audit Report DrRRB.docx.txt` when raising these.

---

## 8. Quick Workflow Summary

```
/blog-admin → enter passkey
   → Create Post (or Edit)
   → Fill Title, Focus Area, Executive Summary (keyword-rich)
   → Write body: H2/H3 structure, internal links, compressed/named images
   → Preview → run §5 checklist
   → Set Visibility = Published → Publish → confirm passkey
   → Verify it appears on /blog
```

---

*Work within §3–§5 for everything you control today. Escalate §6 limitations using the §7 request list to lift the ceiling on what the blog can rank for.*
