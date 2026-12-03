Here's a clean, copy-paste prompt you can drop into Cursor to kick off the project.

---

# Cursor Task: Rebuild Leatex in Next.js using existing Supabase (SEO-first)

## Objectives

1. Connect to my existing **Supabase** project, **inspect the schema and content**, and produce a concise **Data Inventory & Understanding** document (entities, fields, relations, enums, constraints, counts).
2. Use that understanding to design and build a **Next.js (App Router) site** with **server-rendered SEO** for every page (home, categories, product detail, blog).
3. Keep **security** strict (no server keys client-side) and make **SEO correctness** the top priority (unique metadata + JSON-LD per URL).

## Guardrails & Constraints

* **Read-only** when exploring the database. Don't alter schema or data unless I explicitly ask.
* Do **not** expose secrets (service role key, DB URL) in client bundles.
* Prefer **Server Components** and **SSG + ISR**; use SSR only where needed.
* Minimal client JS; ship fast pages.
* Reuse **Supabase Storage** assets for images.
* Follow **accessibility** (WCAG AA) and **performance** best practices.

## Credentials (I will paste these in .env when you ask)

* `SUPABASE_URL`
* `SUPABASE_SERVICE_ROLE_KEY` (server-only; use strictly for schema introspection and server data)
* `SUPABASE_ANON_KEY` (for limited client-side use if needed)
* `SITE_URL` (e.g., `https://leatex.ee`)

## Step 1 — Connect & Understand (Deliverable: Data Inventory)

* Guide me to place env vars in `.env.local` (server keys must stay server-only).
* Use safe introspection to **list all tables, views, functions, policies, and storage buckets**.
* Generate **TypeScript types** from Supabase so we have strong types for development.
* Produce a **Data Inventory** document with:

  * Tables & columns (types, nullability, defaults)
  * Primary/foreign keys & relationships
  * Enums and reference data
  * Row Level Security notes (which tables are protected by RLS)
  * Storage buckets and common object path patterns
  * Approx row counts per key table (products, categories, blog, seo metadata, etc.)
  * Any anomalies or missing fields critical for SEO (e.g., missing slugs, missing canonical/og images)
* Ask me to confirm the inventory before building.

## Step 2 — Site Architecture & SEO Plan (Deliverable: Site Spec)

Create a **Site Specification** that maps data → pages:

* **Pages**: Home, Categories (`/riidest-kotid`, `/paberkotid`, etc.), Product (`/tooted/[slug]`), Blog List, Blog Article (`/blogi/[slug]`), 404.
* **Data sources** per page (which tables/fields).
* **Rendering strategy** per page (SSG+ISR vs SSR).
* **SEO** per page:

  * Unique `<title>`, meta description, canonical
  * Open Graph/Twitter tags
  * JSON-LD types: `Product` (+ `Offer`), `BreadcrumbList`, `Article`
* **Sitemap** coverage & update strategy
* **robots.txt** rules (allow crawl + link to sitemap)
* **Faceted/pagination rules** (e.g., `noindex, follow` for unbounded filters; prev/next for pages)
* **Revalidation plan** (webhook from Supabase → Next.js route → `revalidatePath` / tags)

Have me approve this spec before coding.

## Step 3 — Project Scaffolding (Deliverable: Running Next.js app)

* Initialize **Next.js (App Router, TypeScript)**, Tailwind, shadcn/ui.
* Add server-only and client Supabase helpers with correct secret handling.
* Set up basic routes (empty states OK) for the pages in the spec.
* Add `robots.txt` and `sitemap.xml` route files.
* Confirm app boots locally with env vars.

## Step 4 — Data Layer

* Implement server-side data access functions that read from Supabase using **server credentials**.
* Add query helpers for:

  * Get all product slugs (for static params)
  * Get product by slug (+ linked images/specs)
  * Get SEO metadata by entity/id
  * Category listings with pagination
  * Blog list & article by slug
* Add **tags** (if using cache tags) to group revalidation efficiently.

## Step 5 — Build Pages with SEO (Deliverable: SEO-complete pages)

* For each page, implement:

  * **`generateMetadata()`** server-side using Supabase data
  * Render **JSON-LD** in HTML (Product, Article, BreadcrumbList as applicable)
  * Unique canonical URLs, OG/Twitter tags, fallbacks if fields missing
* Product page requirements:

  * Name, gallery, price/currency, availability, description
  * Brand "Leatex"; `Offer` with URL, price, availability
  * Robust fallbacks for og\:image (first product image or site default)
* Category & Blog pages: include structured data and SEO copy blocks.
* 404 page with `noindex`.

## Step 6 — ISR & Webhooks

* Implement on-demand **revalidation** route.
* Provide me the expected **Supabase webhook** payload and a simple SQL or Studio steps to configure triggers on updates to `products`, `seo_metadata`, `articles`, etc.
* Document how to test: change a row → hit webhook → page updates.

## Step 7 — Performance, A11y, Quality

* Optimize images via Next Image, set correct `sizes`.
* Keep client JS minimal (Server Components by default).
* Ensure focus states, semantic HTML, alt text.
* Achieve Lighthouse ≥ 90 for Performance/SEO/Accessibility on representative pages.
* Verify **Rich Results Test** (Product/Article valid), and social preview debuggers.

## Step 8 — Handover Docs (Deliverables)

* **README** with setup, env vars, local dev, deploy steps, revalidation instructions.
* **Content update guide** for editors using Supabase Studio (what fields drive SEO).
* **Known gaps** or future enhancements list.

## Acceptance Criteria

* "View Source" on product, category, and blog pages shows unique metadata + JSON-LD.
* `/sitemap.xml` lists home, categories, every product and blog article.
* `robots.txt` exposes sitemap and allows crawling.
* Supabase update → revalidation → new content visible without full redeploy.
* No server secrets in client bundles.
* Lighthouse and Rich Results pass.

---

**When you're ready, ask me for the Supabase env vars and start with Step 1 (Data Inventory).**
