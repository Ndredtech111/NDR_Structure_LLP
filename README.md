# NDR Structure LLP — website

A multi-page real-estate website for **NDR Structure LLP** (Bengaluru).

**Author:** T Devamani Raju (<tmaniraj1111@gmail.com>)

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons · `next/image` · `sharp` (image processing)

> This project uses a recent Next.js with breaking changes. Before changing framework-level code, read the guides in `node_modules/next/dist/docs/` (see `AGENTS.md`).

---

## 1. Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint         # type-check (tsc --noEmit)
npm run build        # production build
npm start            # serve the production build
```

Notes
- If you add or rename a project in `src/data/projects.ts`, **restart `npm run dev`** (project pages are statically generated with `dynamicParams = false`).
- If you replace an image file with the same name, delete `.next/dev/cache/images` so the dev server doesn't serve the old copy.
- Don't run `npm run build` while `npm run dev` is running; it disturbs the `.next` folder.

---

## 2. Pages

| Area | Routes |
|---|---|
| Home | `/` |
| About | `/about` |
| Projects | `/projects` (filters) · `/projects/habulus-oasis-grove` · `/projects/habulus-tranquil` |
| Services | `/services` · `/services/residential` · `commercial` · `land-plots` · `property-consultation` · `investment-advisory` |
| Locations | `/locations` · `bengaluru` · `east-bengaluru` · `north-bengaluru` · `south-bengaluru` |
| Insights | `/insights` · 6 article pages |
| Contact / Careers | `/contact` · `/careers` |
| Legal | `/privacy-policy` · `/terms-and-conditions` · `/disclaimer` · `/rera-disclosures` |
| System | `/sitemap.xml` · `/robots.txt` · 404 page · `/api/enquiry` · `/api/careers` |

Every route has its own metadata (title, description, canonical, Open Graph) via `src/lib/seo.ts`; schema.org JSON-LD is added in the layout and on detail pages.

---

## 3. Features

- **Light / Dark theme** — Light/Dark pill in the header. Saved in `localStorage` (`ndr-theme`), defaults to light, no flash on load. Photos have day and night versions that cross-fade.
- **Animated hero scenes** (CSS-only, respect `prefers-reduced-motion`) — Projects (crane), About (blueprint), Services, Contact, Insights, Locations (South Bengaluru map with the two ongoing projects).
- **Thin-line animated SVG icons** that draw on scroll — project stats, spec lists, "What the homes are built with", and the numbered sections (values, process steps, considerations).
- **3D illuminated push-buttons** on every button.
- **Enquiry form** (contact, project and service pages): validation, honeypot, lead-tracking fields (page URL, referrer, UTM), and a **WhatsApp button that builds its message from whatever the visitor typed** (`enquiryMessage()` in `EnquiryForm.tsx`).
- **Projects explorer** with tabs and filters (location, type, status, budget).
- **Gallery** with lightbox, master plan with day/night versions, brochure download.
- Full-width layout, responsive down to phones, accessible (labels, focus rings, `aria-*`, reduced-motion fallbacks).

---

## 4. Where to edit things

| What | File |
|---|---|
| Phone numbers, WhatsApp number, address, hours, email, LLPIN, social links | `src/data/company.ts` |
| Projects (details, specs, gallery, amenities, RERA) | `src/data/projects.ts` |
| Amenity lists | `src/data/habulus-amenities.ts` |
| Services | `src/data/services.ts` |
| Locations | `src/data/locations.ts` |
| Insight articles | `src/data/insights.ts` |
| Careers openings | `src/data/careers.ts` |
| Stock photo ids / which photo is used where | `src/data/photos.ts` |
| Colours, fonts, buttons, scenes, theme styles | `src/app/globals.css` |
| Header / footer / nav | `src/components/layout/` |
| Site-wide SEO + JSON-LD | `src/app/layout.tsx`, `src/lib/seo.ts` |

Brand: Graphite `#171818` · Bone `#ECE8E1` · Ignition Orange `#FF5A1F`. Fonts: Cormorant (headings) and Jost (body/nav) via `next/font/google`.

### Add a new project
1. Put images in `public/projects/<slug>/` (use `name.webp` for day and `name-night.webp` for night).
2. Add an entry to `src/data/projects.ts` (copy an existing one).
3. Restart `npm run dev`. It appears automatically in the list, the sitemap and the location pages.

---

## 5. Images and the day/night system

- Stock photos: `public/photos/<id>-day.jpg` and `<id>-night.jpg` (ids listed in `src/data/photos.ts`).
- Project photos: `public/projects/<slug>/…` — day file plus a `-night` file.
- Home hero: `public/images/hero-day.jpg` / `hero-night.jpg`; welcome image `home-day.jpg` / `home-night.jpg`.
- Enquiry collage: `public/photos/home-living-roof-day.webp` / `-night.webp`.
- `src/components/ui/Picture.tsx` serves the day image and, if a night version exists, cross-fades it in dark mode.
- Original/source files that are not served live in the top-level `images/` folder (kept for reference; safe to leave out of deployment).

Some night images were produced by colour-grading the day photo (no real night render existed). Replace them with real renders when available.

---

## 6. Environment variables

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://your-domain
ENQUIRY_WEBHOOK_URL=        # any HTTPS endpoint that accepts JSON (CRM, Zapier/Make, serverless fn)
ENQUIRY_WEBHOOK_SECRET=
CAREERS_WEBHOOK_URL=
CAREERS_WEBHOOK_SECRET=
```

Secrets are server-side only. **Until a webhook URL is set, `/api/enquiry` and `/api/careers` answer "not configured" and the forms tell the visitor that nothing was sent** (and offer WhatsApp instead). The site never claims an enquiry was delivered when it was not.

---

## 7. Content still to confirm before launch

The site deliberately does **not** invent company facts. These are placeholders or assumptions to review:

- **Email address** — placeholder (`hello@your-domain.example`).
- **LLPIN / registration details**, founding year, milestones, leadership names and photos — not provided; shown as clearly labelled placeholders.
- **Office hours** — set to Mon–Sat, 9:30 am – 6:30 pm (days assumed; confirm).
- **WhatsApp number** — currently the first phone number (+91 87223 55999). Confirm which number receives WhatsApp.
- **Habulus Tranquil** — RERA number, price, possession date: "to be confirmed". **Habulus Oasis Grove** shows RERA `PRM/KA/RERA/1251/308/PR/070526/008630` from the developer's brochure; verify on the Karnataka RERA website.
- **Both projects are the developer's (Habulus) projects** — confirm NDR Structure LLP's role and permission to use developer renders, the brochure and brand names. The brochure PDF carries partner branding.
- **Image licensing** — Unsplash stock photos are free to use; developer renders and the home hero (shows US banknotes) should be confirmed or replaced with owned/licensed photography.
- **Legal pages, insight articles, testimonials, careers openings** — drafts/placeholders; legal pages need review by qualified counsel. Testimonials are placeholders (no fabricated reviews).
- No guaranteed-returns or price promises are made anywhere; keep it that way.

---

## 8. Project structure

```
src/
  app/            routes (App Router), api/, globals.css, sitemap.ts, robots.ts
  components/
    forms/        EnquiryForm, CareerForm, Field, EnquiryCollage
    layout/       Header, Footer, ThemeToggle, FloatingActions
    projects/     ProjectCard, ProjectsExplorer, Gallery, StatsStrip, SpecList, DetailedSpecs
    services/     ServiceShowcase
    ui/           PageHero, hero scenes, NumIcon, Picture, Reveal, CtaBand, …
  data/           all editable content (company, projects, services, locations, insights, careers)
  lib/            seo, validation + webhook forwarding, utils
public/           served assets (photos/, projects/, images/, brochure PDF)
images/           source/original images (not served)
LOGO/             logo source files
brouchar/         developer brochure PDF (source)
```

## Deploy to GitHub Pages (preview)

Live preview: https://ndredtech111.github.io/NDR_Structure_LLP/

`.github/workflows/pages.yml` builds a **fully static** copy on every push to `main` and publishes it.

- GitHub Pages is static hosting, so the build leaves out `src/app/api` and the **enquiry / careers forms do not send anything** there (they tell the visitor so and offer WhatsApp).
- The preview is marked `noindex` and `robots.txt` disallows everything, so search engines do not list it.
- Static build settings (`STATIC_EXPORT=1`, `NEXT_PUBLIC_STATIC=1`, `BASE_PATH`) are set in the workflow; `next.config.ts` switches to `output: "export"` with a base path and a custom image loader.
- To test it locally: set those variables, temporarily move `src/app/api` out, run `npx next build`, and serve `.next-static` under `/NDR_Structure_LLP/`.
- For the real launch use a host that runs Node (Vercel, Netlify, a VPS) so the enquiry API works, then use a normal `npm run build`.

---

## Licence and contributors

- [LICENSE](LICENSE) — proprietary, all rights reserved (third-party assets keep their own terms).
- [CONTRIBUTORS.md](CONTRIBUTORS.md) — people, AI assistance, third-party credits and contribution guidelines.
