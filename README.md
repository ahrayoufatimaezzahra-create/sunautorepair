# Sun Auto Repair — Website

A modern, responsive, SEO-optimized website for **Sun Auto Repair**, built with
Next.js 15 (App Router), TypeScript (strict mode), Tailwind CSS, and shadcn/ui.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + shadcn/ui (Radix primitives)
- **Forms:** React Hook Form + Zod validation
- **Icons:** lucide-react
- **Carousel:** Embla Carousel

## Project Structure

```
sun-auto-repair/
├── app/
│   ├── layout.tsx                # Root layout, fonts, global metadata, JSON-LD
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Tailwind + design tokens
│   ├── sitemap.ts                # Dynamic sitemap.xml
│   ├── robots.ts                 # robots.txt
│   ├── not-found.tsx             # 404 page
│   ├── services/
│   │   ├── page.tsx              # Services overview
│   │   └── [slug]/page.tsx       # Individual service detail page
│   ├── about/page.tsx            # About Us
│   ├── contact/page.tsx          # Contact + booking form + map
│   ├── blog/
│   │   ├── page.tsx              # Blog listing (with category filter)
│   │   └── [slug]/page.tsx       # Blog post detail
│   ├── privacy-policy/page.tsx
│   └── terms-of-service/page.tsx
├── components/
│   ├── ui/                       # shadcn/ui primitives (button, card, accordion, etc.)
│   ├── layout/                   # Header, Footer
│   ├── sections/                 # Page sections (hero, FAQ, testimonials, CTA, etc.)
│   ├── booking-form.tsx          # Online appointment booking form
│   ├── contact-form.tsx          # Contact form with validation
│   ├── newsletter-form.tsx       # Newsletter signup
│   ├── service-card.tsx
│   ├── blog-card.tsx
│   └── schema-org.tsx            # JSON-LD structured data (LocalBusiness, FAQ, etc.)
├── lib/
│   ├── site-config.ts            # Business info: name, address, phone, hours, social
│   ├── icon-map.ts                # Maps service icon names to lucide components
│   ├── utils.ts                  # cn() helper
│   └── data/
│       ├── services.ts           # 8 services with benefits, time, pricing
│       ├── testimonials.ts       # Customer reviews + trust badges
│       ├── team.ts               # Team members + company values
│       ├── faq.ts                # General FAQ content
│       └── blog.ts                # SEO blog articles
├── tailwind.config.ts
├── next.config.ts
└── components.json               # shadcn/ui config
```

## Getting Started

> **Note:** This project was generated in an environment without Node.js
> installed, so dependencies have not been installed and the project has not
> been built/run yet. Follow the steps below on a machine with Node.js 18.18+
> (Node 20 LTS recommended).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

3. Type-check and lint:

   ```bash
   npm run lint
   ```

4. Build for production:

   ```bash
   npm run build
   npm start
   ```

## Customization Checklist

Before launching, update the following:

1. **Business info** — `lib/site-config.ts`: phone numbers, email, address,
   geo-coordinates, business hours, social links, and Google Maps embed URL
   (`mapsEmbedSrc`). Replace the placeholder lat/long and embed URL with your
   real Google Maps "Embed a map" iframe `src`.
2. **Domain** — `lib/site-config.ts` → `url`, and double-check
   `app/sitemap.ts` / `app/robots.ts` (they read from `siteConfig.url`).
3. **Images** — All imagery currently uses royalty-free Unsplash URLs via
   `next/image` (configured in `next.config.ts` under `images.remotePatterns`).
   Replace with your own photography of the shop, team, and vehicles for a
   unique, on-brand look. If you host images locally, put them in `/public`
   and update `next.config.ts` if you remove the Unsplash remote pattern.
4. **Logo / favicon** — Add `app/favicon.ico` and a `public/logo.png` (the
   `ArticleSchema` JSON-LD references `/logo.png` for publisher branding).
5. **Forms** — `components/contact-form.tsx` and `components/booking-form.tsx`
   currently simulate submission (`console.log` + timeout). Wire these up to
   a real backend, e.g.:
   - A Next.js Route Handler at `app/api/contact/route.ts` /
     `app/api/booking/route.ts` that sends email via Resend/SendGrid, or
   - A third-party form service (Formspree, Basin), or
   - A CRM/scheduling integration (e.g. Tekmetric, Shopmonkey).
6. **Newsletter** — `components/newsletter-form.tsx` is a UI-only stub; connect
   to your email provider (Mailchimp, Klaviyo, ConvertKit, etc.).
7. **Content** — `lib/data/services.ts`, `lib/data/team.ts`,
   `lib/data/testimonials.ts`, and `lib/data/blog.ts` contain sample content.
   Replace with real services, pricing, team bios, reviews, and articles.
8. **Analytics** — Add Google Analytics / Tag Manager (or Plausible/Fathom) in
   `app/layout.tsx`, ideally via `next/script` with `strategy="afterInteractive"`.

## SEO Implementation

- **Metadata:** Each page exports a `Metadata` object (title templates, meta
  description, canonical URLs, Open Graph + Twitter cards).
- **Structured data (Schema.org):** `components/schema-org.tsx` provides:
  - `LocalBusinessSchema` (type `AutoRepair`) on every page via the root layout
  - `BreadcrumbSchema` on inner pages
  - `ServiceSchema` on each service detail page
  - `ArticleSchema` on each blog post
  - `FaqSchema` wherever the FAQ accordion is rendered
- **Sitemap:** `app/sitemap.ts` generates `/sitemap.xml` dynamically from
  services and blog posts.
- **Robots:** `app/robots.ts` generates `/robots.txt` and points to the sitemap.
- **URLs:** Clean, descriptive routes (`/services/brake-service`,
  `/blog/5-warning-signs-your-brakes-need-attention`).
- **Headings:** Each page follows a single `<h1>` → `<h2>` → `<h3>` hierarchy.

## Accessibility (WCAG 2.1)

- Skip-to-content link, visible focus rings (`:focus-visible`)
- Semantic landmarks (`header`, `nav`, `main`, `footer`, `aside`)
- All icons marked `aria-hidden="true"`; interactive controls have
  descriptive `aria-label`s
- Form fields use `<Label>`, `aria-invalid`, and `aria-describedby` for errors
- Keyboard-operable mobile menu, accordion, carousel, and select (via Radix UI)
- Color contrast follows the brand palette with AA-compliant text colors

## Performance

- Server Components by default; client components only where interactivity is
  required (forms, carousel, mobile nav, accordion)
- `next/image` with responsive `sizes` and `priority` on above-the-fold images
- `next/font` (Inter + Poppins) with `display: swap` for self-hosted, optimized
  web fonts (no external font requests)
- Route-based code splitting is automatic with the App Router

To verify Lighthouse scores after building:

```bash
npm run build && npm start
# then run Lighthouse in Chrome DevTools against http://localhost:3000
```

## Deployment

### Vercel (recommended)

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. Import the repo into [Vercel](https://vercel.com/new).
3. Vercel auto-detects Next.js — no extra configuration needed.
4. Add your custom domain (`sunautorepair.com`) under **Project → Settings →
   Domains**.
5. Set any environment variables (e.g. form API keys, analytics IDs) under
   **Project → Settings → Environment Variables**.

### Other hosts (Netlify, self-hosted Node server, Docker)

- `npm run build` produces an optimized production build.
- `npm start` runs the production server (`next start`), or deploy with the
  official [Next.js Docker example](https://github.com/vercel/next.js/tree/canary/examples/with-docker)
  for containerized hosting.

## Color Palette

| Token       | Hex       | Usage                          |
| ----------- | --------- | ------------------------------- |
| Primary     | `#F59E0B` | CTAs, highlights, icons          |
| Secondary   | `#111827` | Headings, dark sections, footer |
| Accent      | `#F3F4F6` | Section backgrounds              |
