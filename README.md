# Frontend Developer Portfolio

A fast, trilingual (Uzbek / Russian / English) single-page portfolio with a dark-minimal look, light mode, and subtle motion.

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, next-intl, Motion, next-themes
- **Quality:** Vitest + Testing Library unit tests, Playwright end-to-end tests (desktop and mobile), axe accessibility checks in both themes, Lighthouse mobile 100 / 100 / 100 / 100
- **i18n:** every language has its own URL (`/uz`, `/ru`, `/en`); the first visit follows the browser's language list (falls back to Uzbek) and the choice is remembered

## Getting started

Requires Node.js 26.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates Next route types, then `tsc --noEmit` |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Builds the app and runs Playwright (run `npx playwright install chromium` once) |
| `npm run cv` | Rebuilds `public/cv/cv-{uz,ru,en}.pdf` from the content (needs Playwright's Chromium) |

## Editing the content

Everything personal lives in typed files under [`src/content/`](src/content). Text that differs per language is written as `{ uz, ru, en }`, and TypeScript will complain if a language is missing.

| File | Contents |
| --- | --- |
| `src/content/profile.ts` | Name, intro, email, CV paths, hero stack and highlights, contact links |
| `src/content/projects.ts` | Projects (mark one or two as `featured`) |
| `src/content/experience.ts` | Jobs, newest first. An empty array hides the section and its menu link |
| `src/content/skills.ts` | Skill groups |
| `scripts/cv/content.ts` | What only the CV says: summary, project dates, education, skills, languages |
| `messages/{uz,ru,en}.json` | Interface text (buttons, headings). A unit test checks that all three files have the same keys |

- **CV:** `npm run cv` renders one PDF per language into `public/cv/`. Experience bullets and project descriptions come from `src/content`, so the CV and the site say the same thing; run it again after changing either.
- **Project images:** put them in `public/projects/` (16:10 works best, e.g. 1600×1000) and update `image` in `projects.ts`.
- **Uzbek apostrophes:** use `ʻ` (U+02BB) in oʻ / gʻ and `’` for the tutuq belgisi. A unit test rejects ASCII `'` in `messages/uz.json`.

`npm test` also checks the content itself: unique slugs, one or two featured projects, image and CV files exist, links are `https://`, dates are `YYYY-MM`.

## Deploying (Vercel)

1. Push the repository to GitHub and import it at [vercel.com/new](https://vercel.com/new). The defaults work.
2. If you use your own domain, set the environment variable `NEXT_PUBLIC_SITE_URL` to it (e.g. `https://yourname.dev`). Without it the Vercel production address (`*.vercel.app`) is used. Canonical links, social preview images and the sitemap are built from this address.
3. Deploy. Each language gets its own share preview image at `/{locale}/opengraph-image`.

CI (GitHub Actions) runs lint, typecheck, unit and end-to-end tests on every push and pull request.

---

## Kontentni qanday almashtirish kerak (oʻzbekcha)

1. **Shaxsiy ma’lumotlar:** `src/content/profile.ts` faylida ismingiz, qisqa tanishtiruv, email va aloqa linklarini yozing.
2. **Loyihalar:** `src/content/projects.ts` faylida har bir loyiha uchun nom, tavsif (uch tilda), texnologiyalar va linklarni kiriting. Rasmlarni `public/projects/` papkasiga qoʻying. Eng yaxshi 1–2 loyihaga `featured: true` belgisini qoʻying.
3. **Tajriba:** `src/content/experience.ts`. Ish tajribasi boʻlmasa, massivni boʻsh qoldiring (`[]`) va boʻlim avtomatik yashiriladi.
4. **Koʻnikmalar:** `src/content/skills.ts`.
5. **CV:** `npm run cv` har bir til uchun alohida PDF yasaydi (`public/cv/cv-uz.pdf`, `cv-ru.pdf`, `cv-en.pdf`). Tajriba va loyihalar matni `src/content`dan olinadi, qolgani `scripts/cv/content.ts`da. Kontentni oʻzgartirgandan keyin buyruqni qayta ishga tushiring.
6. Oʻzgarishlardan keyin `npm test` ni ishga tushiring: u xatolarni (yetishmayotgan tarjima, topilmagan rasm va hokazo) koʻrsatadi.
