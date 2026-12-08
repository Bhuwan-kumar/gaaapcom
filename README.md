# Northbridge & Co. — Chartered Accountant Firm Website

A premium, fully responsive CA firm website built with **Next.js (App Router)**, **React**, **Bootstrap 5**, **custom CSS** and **Lucide icons**.

> "Northbridge & Co.", the people, statistics, testimonials and contact details are **placeholders**.
> Replace them with your firm's real information before going live (see *Customising* below).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Requires Node.js 20.9 or newer.

## Pages

| Route | Description |
|---|---|
| `/` | Home: hero, stats, intro, featured services, why us, industries, process, testimonials, insights, CTA |
| `/about` | Introduction, vision & mission, founder profile, values, milestones & achievements, team |
| `/services` | All 12 services, engagement models, process |
| `/services/[slug]` | Individual service detail pages (12, statically generated) |
| `/industries` | 8 industries with key services (anchor links e.g. `/industries#healthcare`) |
| `/insights` | Featured article + filterable article grid |
| `/insights/[slug]` | Article detail with sidebar and related articles |
| `/contact` | Info cards, validated contact form, consultation panel, Google Map, FAQs |
| `/privacy-policy`, `/terms` | Legal pages (template text: have it reviewed) |
| `/api/contact` | Form endpoint (validates input; connect your email/CRM here) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically for SEO |

## Project structure

```
app/                 Pages (App Router), globals.css, API route, sitemap, robots
components/          Reusable UI: Header, Footer, Hero, ServiceCard, AboutSection,
                     Testimonial, ContactForm, BlogCard, PageHero, CTASection, ...
data/                All content: site.js, services.js, industries.js, posts.js, team.js, images.js
public/images        Put your own photos here
```

## Customising

- **Firm details** (name, phone, email, address, WhatsApp number, socials, stats, FAQs, testimonials): `data/site.js`
- **Services / Industries / Articles / Team**: the matching file in `data/`
- **Images**: every photo URL is in `data/images.js`. The defaults are Unsplash photos. To use your own,
  put files in `public/images/` and change the URL to e.g. `'/images/office.jpg'`.
- **Colours & typography**: CSS variables at the top of `app/globals.css`
  (`--ink`, `--brass`, `--ivory`, `--sage`, Manrope + Inter).
- **Logo**: `components/Logo.jsx` (SVG monogram); swap for your own SVG/PNG.
- **Contact form delivery**: `app/api/contact/route.js` has a `TODO` where you send email
  (e.g. Resend or Nodemailer) or post to your CRM.
- **Map location**: `SITE.mapQuery` in `data/site.js`.

## Features

- Sticky header (transparent over hero → solid on scroll), mega-menu for Services, dropdown for Industries
- Slide-in mobile menu with nested sections, Escape to close, scroll lock
- Floating WhatsApp button and back-to-top button
- Scroll-reveal animations and animated counters (respect `prefers-reduced-motion`)
- Accessible forms (labels, inline errors, `aria-invalid`), skip link, focus styles, semantic landmarks
- SEO: per-page metadata, canonical URLs, Open Graph, JSON-LD (AccountingService + Article), sitemap, robots
- Optimised images through `next/image`
