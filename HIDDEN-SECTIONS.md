# Hidden sections and what is still a placeholder

Some parts of the website were built as placeholders because the real company information was not available. Nothing was invented. This file lists what is **hidden for now**, how to show it again, and which placeholders are **still visible**.

## 1. Hidden for now

| Section | Page | Why hidden | How to show it again |
|---|---|---|---|
| **Leadership** — "The people behind NDR Structure LLP" (three empty cards) | About (`/about`) | Needs real names, designations, photos and short bios | In [`src/app/about/page.tsx`](src/app/about/page.tsx) set `const SHOW_LEADERSHIP = true;`, then replace the three placeholder cards with the real team |
| **Milestones** — "Our journey" (`[Year] — Milestone to be added`) | About (`/about`) | Needs the company's real history and years | In the same file set `const SHOW_MILESTONES = true;`, then replace the placeholder list with real years and milestones |

Both are controlled by the two `const SHOW_… = false;` lines near the top of `src/app/about/page.tsx`. The code is kept, only not displayed.

Also hidden automatically (no action needed): the "Sample listings" banners on Home and Projects appear **only** if a project is marked `isPlaceholder: true` in `src/data/projects.ts`. All current projects are real, so the banners do not show.

## 2. Still visible placeholders (decide before launch)

| Where | What is shown | What is needed |
|---|---|---|
| About → "Why NDR Structure LLP exists" | Note: "Founding story, year of establishment and milestones to be provided by the company." | Real founding story and year, or hide the note |
| Home → Client voices | Two testimonial boxes: "[Verified client testimonial to be added…]" | Real, written-permission testimonials, or hide the section |
| Careers → Open positions | Two "(Sample opening)" jobs and a "replace with real vacancies" note | Real vacancies in `src/data/careers.ts`, or hide the list |
| Locations | Note: "Confirm the markets the company actively serves before launch." | Confirm served markets |
| Footer / schema | LLPIN shows `[LLPIN — to be provided]` in `src/data/company.ts` | Real LLPIN |
| RERA disclosures | Agent registration details "[to be provided…]" | Real RERA agent registration details, if applicable |
| Legal pages (Privacy, Terms, Disclaimer) | "Draft for review" banner | Review by qualified legal counsel, then remove the banner |
| Project pages | Developer photos, prices, possession dates, RERA numbers are "To be confirmed" where unknown | Verified details from each developer |

## 3. How to hide any of these quickly

Wrap the section in a switch, for example:

```tsx
const SHOW_THING = false;
…
{SHOW_THING && (
  <section>…</section>
)}
```

Then change the value to `true` when the real content is ready. Ask the developer (or Claude) to do it for any item in section 2.

## 4. Before the public launch

Go through section 2 and the launch checklist in [`TODO.md`](TODO.md). The site should not go public with visible "to be provided" notes unless that is intended.
