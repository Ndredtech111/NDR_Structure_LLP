# What still needs to be done — NDR Structure LLP website

The site is built and all 29 pages work in light and dark mode on desktop and phone. This file lists what is left **before it goes live**. Tick items off as you finish them.

Legend: 🔴 must do before launch · 🟡 should do · 🟢 nice to have

---

## 1. Company details (give the real information) 🔴

Edit `src/data/company.ts`. Anything marked "placeholder" is shown on the site with a visible "to be provided" label until you replace it.

- [ ] 🔴 **Official email address** (currently `hello@your-domain.example`). After setting it, change `isPlaceholder` to `false`.
- [ ] 🔴 **LLPIN / registration number** (currently "[LLPIN — to be provided]").
- [ ] 🔴 **Confirm which number is used for WhatsApp** (currently +91 87223 55999, the first number).
- [ ] 🟡 **Confirm office days** — hours are set to Mon–Sat, 9:30 am – 6:30 pm (Mon–Sat is an assumption).
- [ ] 🟡 **Social media links** (Instagram, LinkedIn, Facebook, YouTube) — add them to `social` in `company.ts`; the footer shows them automatically.
- [ ] 🟡 **Real estate agent RERA registration** of NDR Structure LLP, if applicable (shown on the RERA Disclosures page as "to be provided").

## 2. About page content 🔴

`src/app/about/page.tsx`

- [ ] 🔴 Founding story and year of establishment.
- [ ] 🔴 Leadership names, photographs and short biographies (three empty cards are shown).
- [ ] 🟡 Milestones / journey (three "[Year] — Milestone" placeholders).
- [ ] 🟡 Review the vision and mission wording.

## 3. Projects 🔴

`src/data/projects.ts`, images in `public/projects/<slug>/`

- [ ] 🔴 **Confirm NDR Structure LLP's role** for Habulus Oasis Grove and Habulus Tranquil (channel partner / marketing partner / other) and get the developer's **written permission** to use their renders, brochure, plans and names.
- [ ] 🔴 **Habulus Tranquil**: add the RERA number (currently "to be confirmed"), possession date, starting price and confirm status (set to Ongoing).
- [ ] 🔴 **Habulus Oasis Grove**: verify the RERA number `PRM/KA/RERA/1251/308/PR/070526/008630` on the Karnataka RERA website; add price and possession date.
- [ ] 🟡 Add **floor plans** and unit sizes (pages currently say "Floor plans are not published here yet").
- [ ] 🟡 Decide whether to keep the **Download Brochure** button — the PDF carries partner branding and an "EOI window closing soon" notice. Replace with a clean brochure if possible.
- [ ] 🟡 Replace the **Tranquil "front" view** or any other image that is low-resolution.
- [ ] 🟢 Add more projects (completed / upcoming) when available. See "Add a new project" in `README.md`.

## 4. Remove sample / placeholder notes 🔴

When real content is in, delete these visible notes (search for `PlaceholderNote`):

- [ ] 🔴 Home page — "Sample listings — replace with verified projects before launch." and the **testimonials placeholder block** (use real, permitted client reviews or remove the section).
- [ ] 🔴 Projects page — "Sample listings for design review…".
- [ ] 🔴 Careers page — sample openings ("Property Consultant", "Digital Marketing Executive"); replace with real vacancies or remove the list.
- [ ] 🔴 Locations page — "Confirm the markets the company actively serves."
- [ ] 🔴 About page notes (after adding real content).
- [ ] 🔴 Contact page — "Official email to be provided" note.

## 5. Enquiry forms & lead delivery 🔴

Right now **enquiries are not delivered anywhere**: the forms honestly tell visitors that nothing was sent. The WhatsApp button works.

- [ ] 🔴 Choose where leads go (CRM, Google Sheet via Zapier/Make, email service, or a small backend).
- [ ] 🔴 Create `.env.local` from `.env.example` and set `ENQUIRY_WEBHOOK_URL` / `ENQUIRY_WEBHOOK_SECRET` and `CAREERS_WEBHOOK_URL` / `CAREERS_WEBHOOK_SECRET`.
- [ ] 🔴 Test: submit each form (contact, project, service, careers) and confirm it arrives.
- [ ] 🟡 Careers form: decide how résumé files are stored (the endpoint currently forwards details; add file storage if you want the file itself).
- [ ] 🟡 Add spam protection (reCAPTCHA / Turnstile) if spam appears. A honeypot is already in place.
- [ ] 🟡 Add rate limiting on `/api/enquiry` and `/api/careers`.
- [ ] 🟢 Send an auto-reply or confirmation email to the visitor.

## 6. Legal and compliance 🔴

- [ ] 🔴 Have a lawyer review and approve **Privacy Policy, Terms & Conditions, Disclaimer and RERA Disclosures** (they are drafts, marked "Draft for review"), then remove the draft note.
- [ ] 🔴 Add a **cookie / consent banner** if analytics or marketing tags are added.
- [ ] 🔴 Check the **Insight articles** (6 drafts) with someone qualified; they are general information only. Edit or replace with your own articles.
- [ ] 🟡 Keep the rule: **no guaranteed returns, no invented prices, awards or approvals.**

## 7. Images and licensing 🟡

- [ ] 🟡 **Home hero photo** shows US banknotes — consider a photo that suits an Indian audience, or confirm you have the right to use it.
- [ ] 🟡 Confirm the licence of all supplied or generated day/night renders (home hero, house collage, Habulus images).
- [ ] 🟡 Replace **colour-graded night images** (made from day photos) with real night renders where you have them.
- [ ] 🟡 Replace stock photos (Unsplash) with your own photography of real projects, offices and team when available.
- [ ] 🟢 Add alt text review for every photo (descriptive, not keyword-stuffed).

## 8. Domain, hosting and SEO 🔴

- [ ] 🔴 Buy / point the **domain** and choose hosting (Vercel, Netlify, a VPS, etc.).
- [ ] 🔴 Set `NEXT_PUBLIC_SITE_URL` to the real domain (used for canonical links, sitemap, Open Graph and schema).
- [ ] 🔴 Run `npm run build` and fix any build error before deploying.
- [ ] 🟡 Submit `/sitemap.xml` to **Google Search Console** and Bing Webmaster Tools.
- [ ] 🟡 Create and verify a **Google Business Profile** for the BTM office; make sure name, address and phone match the website exactly.
- [ ] 🟡 Check the **Open Graph / share image** (`public/brand/og.png`) by sharing a link on WhatsApp.
- [ ] 🟡 Add real **schema.org** values (email, social profiles, logo) once the details above are final.
- [ ] 🟢 Redirects from any old site URLs, if there was a previous site.

## 9. Analytics and tracking 🟡

- [ ] 🟡 Add Google Analytics 4 / Meta Pixel (with the consent banner above).
- [ ] 🟡 Track key actions: enquiry submitted, WhatsApp click, phone click, brochure download.
- [ ] 🟢 Capture UTM values in the lead (already collected by the form; make sure your CRM stores them).

## 10. Quality checks before launch 🟡

- [ ] 🟡 Test on **real phones** (Android and iPhone) and in Safari, Chrome, Edge and Firefox. Testing so far was in Chromium only.
- [ ] 🟡 Run **Lighthouse** (performance, accessibility, SEO) on Home, a project page and Contact. Compress any very large images.
- [ ] 🟡 Test with keyboard only and a screen reader for the header, forms and gallery.
- [ ] 🟡 Check **dark mode** and **reduced-motion** on the final content.
- [ ] 🟡 Re-check every page after replacing placeholders (long names or new text can change layouts).
- [ ] 🟢 Add automated tests (type-check + Playwright smoke test of all routes) to CI.

## 11. Project housekeeping 🟢

- [ ] 🟢 **Put the project in git** (it is not a git repository yet, so deleted files cannot be recovered) and push to a private GitHub repository.
- [ ] 🟢 Move the source images folder `images/` (83 MB) and `brouchar/` out of the repo (or into Git LFS / cloud storage) so the repository stays small.
- [ ] 🟢 Rename the `brouchar/` folder (spelling) and `public/projects/habulus-og/` to `oasis-grove` if you want cleaner names (update the paths in `src/data/projects.ts`).
- [ ] 🟢 Review `LICENSE` and `CONTRIBUTORS.md` with a lawyer and add other contributors.
- [ ] 🟢 Follow the system light/dark setting on a visitor's first visit (currently always starts in light).
- [ ] 🟢 Add animated hero scenes for Careers and the legal pages (they still use a static illustration).

---

### Suggested order

1. Company details (section 1) and About content (section 2).
2. Confirm the Habulus partnership and permissions (section 3), then clean up the projects.
3. Connect enquiry delivery and test it (section 5).
4. Legal review (section 6) and remove placeholder notes (section 4).
5. Domain, hosting, SEO (section 8), analytics (section 9).
6. Final testing (section 10), then launch.
