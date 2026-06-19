# Knowledge Transfer (KTA) Document — Blog Dashboard

**Project:** Dr. RRB Portfolio
**Module:** Blog Admin Dashboard & Public Blog
**Last updated:** 2026-06-19
**Audience:** Developers and maintainers taking over the blog feature

---

## 1. Overview

The blog system has two halves:

| Surface | Route | Purpose |
| --- | --- | --- |
| **Public blog** | `/blog` | Lists published posts, lets visitors read a post with category filtering. |
| **Admin dashboard** | `/blog-admin` | Passkey-protected UI to create, edit, publish/unpublish, and delete posts using a rich-text editor with image uploads. |

Posts are stored in **MongoDB** (via Mongoose) and images are stored in **Cloudinary**. There is no separate auth session — every write action is authorized by a server-checked **passkey**.

---

## 2. Architecture at a Glance

```
Browser (Next.js App Router, client components)
   │
   ├── /blog            → app/blog/page.tsx          (public, reads /api/blog)
   ├── /blog-admin      → app/blog-admin/page.tsx    (admin UI; 3 views: lock / dashboard / editor)
   │                       └── components/blog/RichTextEditor.tsx (contentEditable WYSIWYG)
   │
   └── API routes (app/api/blog/*)
        ├── GET  /api/blog              list published posts
        ├── POST /api/blog              create post           (passkey)
        ├── GET  /api/blog/[id]         fetch one post
        ├── PUT  /api/blog/[id]         update post           (passkey)
        ├── DELETE /api/blog/[id]       delete post           (passkey)
        ├── POST /api/blog/upload       upload image → Cloudinary (passkey)
        ├── POST /api/blog/verify       verify passkey
        └── GET  /api/blog/seed?key=…   wipe + reseed sample posts (passkey)
                 │
                 └── lib/db.ts (cached Mongoose connection) → MongoDB
                     lib/models/BlogPost.ts (schema)
```

---

## 3. Key Files

| File | Responsibility |
| --- | --- |
| [app/blog-admin/page.tsx](../app/blog-admin/page.tsx) | The entire admin dashboard: lock screen, post list, editor form, preview, passkey modal, toasts. |
| [components/blog/RichTextEditor.tsx](../components/blog/RichTextEditor.tsx) | WYSIWYG editor (contentEditable + `document.execCommand`): formatting, links, image upload, clear-all. |
| [app/blog/page.tsx](../app/blog/page.tsx) | Public blog list + reader view. |
| [app/api/blog/route.ts](../app/api/blog/route.ts) | List published posts (GET), create post (POST). |
| [app/api/blog/[id]/route.ts](../app/api/blog/[id]/route.ts) | Fetch / update / delete a single post. |
| [app/api/blog/upload/route.ts](../app/api/blog/upload/route.ts) | Image upload to Cloudinary. |
| [app/api/blog/verify/route.ts](../app/api/blog/verify/route.ts) | Passkey verification for login + action confirmation. |
| [app/api/blog/seed/route.ts](../app/api/blog/seed/route.ts) | Dev helper to reset the collection to sample posts. |
| [lib/models/BlogPost.ts](../lib/models/BlogPost.ts) | Mongoose schema. |
| [lib/db.ts](../lib/db.ts) | Cached MongoDB connection helper. |

---

## 4. Data Model — `BlogPost`

Defined in [lib/models/BlogPost.ts](../lib/models/BlogPost.ts). All fields are required; defaults shown.

| Field | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | String | — | Article title. |
| `category` | String | `General` | "Focus area". Preset options + free-text "Others". |
| `excerpt` | String | — | Short summary shown on the index page. |
| `content` | String | — | **HTML** produced by the rich-text editor. |
| `date` | String | — | Human-readable, e.g. `"May 10, 2024"` (not a Date object). |
| `readTime` | String | `5 min read` | Free text. |
| `accentColor` | String | `#0F52BA` | Hex color used for theming the post card/border. |
| `published` | Boolean | `true` | `false` = draft (hidden from public list). |
| `createdAt` / `updatedAt` | Date | auto | From `{ timestamps: true }`. Public list sorts by `createdAt` desc. |

> Note: `content` is stored as raw HTML and rendered with `dangerouslySetInnerHTML`. See **Security** (§9).

---

## 5. Admin Dashboard Flow (`/blog-admin`)

The page is a single client component with three views driven by `view` state: `'lock' | 'dashboard' | 'editor'`.

### 5.1 Lock view (login)
- User enters the admin passkey → `POST /api/blog/verify`.
- On success: the passkey is cached in `sessionKeyRef` (in-memory ref, **not** persisted), and `view → 'dashboard'`.
- The passkey input state is cleared after login.

### 5.2 Dashboard view (post list)
- On entering, `fetchPosts()` calls `GET /api/blog` and renders the list.
- ⚠️ **Known gap:** `GET /api/blog` returns **only `published: true`** posts. The admin list therefore does **not** show drafts. (See §10.)
- Actions per post: **Edit**, **Delete**, toggle visibility.

### 5.3 Editor view (create / edit)
- `openEditor(post?)` populates `form` (or `BLANK_FORM` for new) and opens the editor.
- Form fields: Title, **Focus Area** (combobox with presets + "Others" free-text), Publication Date, Read Duration, Executive Summary (excerpt), Thematic Accent (color), Visibility toggle, and the **Article Body** (RichTextEditor).
- **Preview** toggles a rendered HTML preview (`.article-preview` styles).
- **Publish/Save** → `handleSave()` validates required fields, then prompts the passkey modal and calls:
  - `POST /api/blog` (new) or `PUT /api/blog/[id]` (edit), with `{ ...form, passkey }`.

### 5.4 Security model in the UI
- The passkey is requested again via `PasskeyModal` for **save** and **delete** (defense in depth), even though it's cached for uploads.
- `sessionKeyRef` exists so the **image upload** inside the editor can authorize without re-prompting mid-typing. It is cleared on logout.

---

## 6. Rich Text Editor (`components/blog/RichTextEditor.tsx`)

A lightweight `contentEditable` WYSIWYG built on the (legacy but widely supported) `document.execCommand` API. Loaded with `next/dynamic` (`ssr: false`) because it touches `window`/`document`.

**Props:**
| Prop | Purpose |
| --- | --- |
| `value` / `onChange` | Controlled HTML string. (Initialized once via `initialized` ref to avoid clobbering the caret.) |
| `getPasskey()` | Supplies the cached admin passkey for image uploads. |
| `onError(msg)` | Surfaces upload errors as parent toasts. |
| `placeholder`, `minHeight` | Cosmetic. |

**Toolbar capabilities:**
- Block format (Paragraph / H1–H3 / Blockquote), font size.
- Bold, Italic, Underline, Strikethrough.
- Align left/center/right; bullet & numbered lists.
- **Link** — uses selected text as anchor text, or prompts for link text; normalizes URL (adds `https://`), sets `target="_blank" rel="noopener noreferrer"`.
- **Image** — opens a file picker, uploads to `/api/blog/upload`, inserts a centered `<img>` block followed by an empty paragraph so the caret lands below the image. Shows an "Uploading…" spinner.
- Text color, highlight color.
- **Clear Formatting** (eraser) vs **Clear All Content** (red trash, opens a styled confirm modal).

**Paste behavior:** plain-text pastes containing URLs are auto-linkified (URLs become clickable `<a>` tags rather than plain text); rich HTML pastes are left as-is. Selection position is tracked (`saveSelection` / `savedRange`) so toolbar/file-dialog interactions insert at the right caret position.

---

## 7. Image Uploads (`/api/blog/upload`)

- Accepts `multipart/form-data` with `file` and `passkey`.
- Verifies passkey, restricts MIME types to `jpeg/png/webp/gif/avif`, enforces a **10 MB** limit.
- Streams the buffer to **Cloudinary** (`folder: 'blog'`) and returns `{ success, url }` (the `secure_url`).
- The returned URL is embedded as an `<img src>` in the post HTML — images are referenced from Cloudinary, not stored in MongoDB.

---

## 8. Environment Variables

Required in `.env` (see also `.env.example` if present):

| Variable | Used by | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | [lib/db.ts](../lib/db.ts) | MongoDB connection string. |
| `BLOG_ADMIN_PASSKEY` | all write routes, verify, seed | The single shared admin passkey. |
| `CLOUDINARY_CLOUD_NAME` | upload route | Cloudinary account. |
| `CLOUDINARY_API_KEY` | upload route | Cloudinary auth. |
| `CLOUDINARY_API_SECRET` | upload route | Cloudinary auth (server-only). |

> ⚠️ The `.env` keys for `BLOG_ADMIN_PASSKEY` and the `CLOUDINARY_*` group currently have a space before `=` (`KEY =value`). dotenv trims this, so it works — but keep the format consistent to avoid confusion.

---

## 9. Security Notes

1. **Single shared passkey.** There are no user accounts/sessions; every write checks `passkey === process.env.BLOG_ADMIN_PASSKEY` server-side. Treat the passkey like a password — rotate by changing the env var.
2. **Passkey caching.** The verified passkey lives in an in-memory ref (`sessionKeyRef`) only while the tab is open; it is never written to storage and is cleared on logout. A page refresh forces re-login.
3. **HTML content is rendered raw** via `dangerouslySetInnerHTML` on both the public reader and the admin preview. The content originates only from the trusted admin, but be aware this is an XSS surface — do not render this HTML for untrusted authors without sanitization (e.g. DOMPurify).
4. **Seed route is destructive.** `GET /api/blog/seed?key=…` calls `deleteMany({})` then reseeds. It requires the passkey but should not be exposed in production usage.

---

## 10. Known Gaps / Follow-ups

- **Drafts invisible in admin:** `GET /api/blog` filters to `published: true`, so the admin dashboard list cannot see or manage unpublished drafts. Consider an authenticated `GET /api/blog?all=true` (passkey-gated) or a separate admin list endpoint.
- **No HTML sanitization** on stored/rendered content (see §9.3).
- **No pagination** on the public/admin list (loads all posts).
- **`date` is a free-text string**, not a real date — sorting/formatting relies on `createdAt` instead.
- **Orphaned Cloudinary images:** deleting a post does not delete its uploaded images from Cloudinary.

---

## 11. Common Operations (Runbook)

| Task | How |
| --- | --- |
| Run locally | `npm run dev`, open `http://localhost:3000/blog-admin`. |
| Log in | Enter `BLOG_ADMIN_PASSKEY`. |
| Seed sample data | Visit `GET /api/blog/seed?key=<passkey>` (⚠️ wipes the collection first). |
| Add an image to a post | In the editor, click **Image**, pick a file (≤10 MB, image types only). |
| Unpublish a post | Edit it, toggle **Visibility** to Draft, save. (Note: it then disappears from the admin list — see §10.) |
| Change the passkey | Update `BLOG_ADMIN_PASSKEY` in the environment and redeploy. |
| Rotate Cloudinary creds | Update `CLOUDINARY_*` env vars and redeploy. |

---

## 12. Tech Stack Reference

- **Framework:** Next.js (App Router), React client components.
- **Styling:** Tailwind CSS; Framer Motion for transitions.
- **Icons:** lucide-react.
- **DB:** MongoDB via Mongoose (cached connection in `lib/db.ts`).
- **Media:** Cloudinary (`cloudinary` Node SDK, server-side signed uploads).
