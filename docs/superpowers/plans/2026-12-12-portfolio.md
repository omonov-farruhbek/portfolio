# Frontend Developer Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A fast, trilingual (uz/ru/en), dark-minimal single-page portfolio that gets a frontend developer invited to interviews.

**Architecture:** Next.js App Router with every page under `src/app/[locale]/`, statically generated per locale. next-intl handles routing, locale detection (proxy) and UI strings; personal content lives in typed TS files under `src/content/`. Styling is Tailwind v4 with CSS-variable design tokens for dark/light themes; scroll reveals are CSS + IntersectionObserver, richer motion (hero glow, menu, card hover) uses Motion.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, next-intl 4, Motion (`motion/react`), next-themes, lucide-react, Vitest + Testing Library (unit), Playwright + @axe-core/playwright (e2e), GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-design.md` (written in Uzbek; read it alongside this plan).

## Global Constraints

- Locales are exactly `uz`, `ru`, `en`; `defaultLocale: 'uz'`; `localePrefix: 'always'`; chosen locale remembered by next-intl's `NEXT_LOCALE` cookie.
- Detection: first entry of `Accept-Language` (in priority order) matching uz/ru/en wins, else `uz` — next-intl's built-in matcher; write no custom detection.
- Next 16: the request interceptor file is `src/proxy.ts` (not `middleware.ts`); route `params` are a `Promise`.
- Uzbek copy uses `ʻ` (U+02BB) in oʻ/gʻ and `’` (U+2019) for the tutuq belgisi — never ASCII `'`.
- Fonts: Inter (sans) + JetBrains Mono (mono) via `next/font/google`, subsets `['latin', 'latin-ext', 'cyrillic']`.
- Dark is the default theme regardless of OS setting (`defaultTheme="dark"`, `enableSystem={false}`); light theme via toggle, persisted; no flash on load.
- Brand colours (dark): bg `#09090d`, surface `#15151d`, border `#262632`, text `#e9e9f1`, muted `#9a9aab`, gradient text `#8b6cff → #4ad6ff`, glow `rgba(124,92,255,.45)`, success `#34c759`. Primary button fill `#6c47ff → #1f6fd6` with white text in both themes (bright gradient is never a text background).
- WCAG AA contrast in both themes; full keyboard use with visible focus; `prefers-reduced-motion: reduce` → no animation and nothing hidden.
- No backend, no contact form, no CMS, no blog.
- Placeholder content must be obviously placeholder: name `Ism Familiya`, URLs on `example.com`.
- Package manager npm (Node 26). Use the latest stable versions at install time.
- Commits: Conventional Commits in English, one per task (more is fine). **No `Co-Authored-By` or any AI attribution trailer. Never push.**
- Target: Lighthouse mobile ≥ 95 in Performance, Accessibility, Best Practices, SEO.

## Review Focus

1. **JavaScript disabled or reduced motion** — all content (hero heading, project titles) must be visible; reveal animations may never leave content at opacity 0. Pinned in Task 6.
2. **Narrow phones (320px) in Russian, the longest copy** — no horizontal scroll, header controls still usable. Pinned in Task 5.
3. **Switching language while scrolled to a section** (`/uz#projects`) — the new locale keeps the `#projects` hash. Pinned in Task 5.
4. **Unknown locale / mistyped path** (`/fr`, `/uz/nope`) — a localized 404 page with status 404, no crash or redirect loop. Pinned in Task 2.
5. **Clipboard API missing or rejecting** (plain http, old browsers) — "Copy email" does not throw and does not claim success; the visible mailto link still works. Pinned in Task 8.

---

## File Structure

```
.github/workflows/ci.yml            CI: lint, typecheck, unit, build, e2e
e2e/*.spec.ts                       Playwright specs (one per task area)
messages/{uz,ru,en}.json            UI strings (identical key sets)
public/cv/cv-{uz,ru,en}.pdf         placeholder CVs
public/projects/*.svg               placeholder project images
scripts/make-placeholder-cv.mjs     writes the placeholder PDFs
src/proxy.ts                        next-intl locale detection/redirect
src/global.d.ts                     next-intl AppConfig typing
src/i18n/{routing,navigation,request}.ts
src/config/site.ts                  site URL
src/content/{types,profile,projects,experience,skills,index}.ts
src/lib/{content,nav}.ts (+ .test.ts), src/lib/{messages,content-integrity}.test.ts
src/app/layout.tsx, src/app/not-found.tsx            pass-through root + root fallback
src/app/[locale]/{layout,page,not-found,opengraph-image}.tsx
src/app/[locale]/[...rest]/page.tsx                  calls notFound()
src/app/{sitemap,robots}.ts, src/app/globals.css
src/components/ui/{Button,Chip,SectionHeading,Reveal,RevealObserver}.tsx
src/components/layout/{ThemeProvider,ThemeToggle,LocaleSwitcher,Header,MobileMenu,Footer}.tsx
src/components/sections/{Hero,HeroGlow,Projects,ProjectCard,Experience,Skills,Contact,CopyEmailButton}.tsx
```

---

### Task 1: Scaffold, git and test tooling

**Files:**
- Create: whole Next.js scaffold, `.gitignore` entry, `vitest.config.ts`, `playwright.config.ts`, `e2e/smoke.spec.ts`
- Modify: `package.json` (scripts)

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`tsc --noEmit`), `test` (`vitest run`), `test:e2e` (`playwright test`); path alias `@/*` → `src/*` (also in Vitest); Playwright `baseURL` `http://localhost:3100`.

- [ ] **Step 1: Init git and commit the docs**

Git author identity must already be configured (the owner supplies it; do not invent one).
```bash
git init -b main
printf ".superpowers/\n" > .gitignore
git add .gitignore docs
git commit -m "docs: add portfolio design spec and implementation plan"
```

- [ ] **Step 2: Scaffold Next.js into the existing folder**

```bash
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
```
If it refuses because the folder is not empty, move `.superpowers/` to the scratchpad, rerun, move it back. Make sure `.superpowers/` is still in `.gitignore` afterwards (merge with the generated one).

- [ ] **Step 3: Install test tooling and wire scripts**

```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @playwright/test @axe-core/playwright
npx playwright install chromium
```
`vitest.config.ts`: plugin-react, alias `@` → `./src`, `include: ['src/**/*.test.{ts,tsx}']`, default environment `node` (component tests opt in with `// @vitest-environment jsdom`), setup file importing `@testing-library/jest-dom/vitest`.
`playwright.config.ts`: `testDir: 'e2e'`, projects `chromium` (Desktop Chrome) and `mobile` (Pixel 7), `webServer: { command: 'npm run build && npm run start -- --port 3100', url: 'http://localhost:3100', reuseExistingServer: !process.env.CI, timeout: 180_000 }`.
Exclude `e2e/` and `playwright.config.ts` from Vitest and keep them type-checked.
Convention for all later specs: tests that need the desktop header nav skip on the `mobile` project (`test.skip(({ isMobile }) => isMobile)`); tests that set their own viewport or are about the mobile menu run on `chromium` only.

- [ ] **Step 4: Write the smoke e2e test**

```ts
// e2e/smoke.spec.ts
test('home responds', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.ok()).toBe(true);
});
```

- [ ] **Step 5: Verify the toolchain**

Run: `npm run lint && npm run typecheck && npx vitest run --passWithNoTests && npm run test:e2e -- e2e/smoke.spec.ts`
Expected: all exit 0, smoke test passes on both projects.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with Vitest and Playwright"
```

---

### Task 2: Locale routing, messages and 404

**Files:**
- Create: `src/i18n/routing.ts`, `src/i18n/navigation.ts`, `src/i18n/request.ts`, `src/proxy.ts`, `src/global.d.ts`, `messages/{uz,ru,en}.json`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/not-found.tsx`, `src/app/[locale]/[...rest]/page.tsx`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/lib/messages.test.ts`, `e2e/i18n.spec.ts`
- Modify: `next.config.ts` (wrap with `createNextIntlPlugin()`), delete scaffold `src/app/page.tsx`
- Delete: `e2e/smoke.spec.ts` (superseded)

**Interfaces:**
- Produces: `routing` (`defineRouting`), `Link`, `redirect`, `usePathname`, `useRouter`, `getPathname` from `@/i18n/navigation`; `type Locale = 'uz' | 'ru' | 'en'` exported from `@/i18n/routing` (`(typeof routing.locales)[number]`); message keys below; `[locale]/layout.tsx` renders `<html lang={locale} suppressHydrationWarning>` and `NextIntlClientProvider`, calls `setRequestLocale`, `notFound()` when `!hasLocale(routing.locales, locale)`, and exports `generateStaticParams` for all locales.
- `src/proxy.ts`: `export default createMiddleware(routing)`; matcher `'/((?!api|_next|_vercel|.*\\..*).*)'`.

Message keys (all three files must have exactly this key set; `{name}` is an ICU argument):

| key | en | uz | ru |
|---|---|---|---|
| meta.title | {name} — Frontend Developer | {name} — Frontend dasturchi | {name} — Frontend-разработчик |
| meta.description | Frontend developer portfolio: projects, experience and skills. | Frontend dasturchi portfoliosi: loyihalar, tajriba va koʻnikmalar. | Портфолио frontend-разработчика: проекты, опыт и навыки. |
| nav.projects | Projects | Loyihalar | Проекты |
| nav.experience | Experience | Tajriba | Опыт |
| nav.skills | Skills | Koʻnikmalar | Навыки |
| nav.contact | Contact | Aloqa | Контакты |
| nav.menu | Menu | Menyu | Меню |
| nav.skip | Skip to content | Asosiy qismga oʻtish | Перейти к содержимому |
| theme.toLight | Switch to light theme | Yorugʻ rejimga oʻtish | Включить светлую тему |
| theme.toDark | Switch to dark theme | Qorongʻi rejimga oʻtish | Включить тёмную тему |
| locale.label | Language | Til | Язык |
| hero.badge | Open to new opportunities | Yangi ishga tayyorman | Открыт к предложениям |
| hero.greeting | Hi, I’m {name} — | Salom, men {name} — | Привет, я {name} — |
| hero.role | Frontend developer | Frontend dasturchiman | Frontend-разработчик |
| hero.cv | Download CV | CV yuklab olish | Скачать CV |
| hero.contact | Get in touch | Bogʻlanish | Связаться |
| projects.title | Projects | Loyihalar | Проекты |
| projects.subtitle | Selected work | Tanlangan ishlar | Избранные работы |
| projects.featured | Featured | Asosiy | Главное |
| projects.live | Live demo | Saytni koʻrish | Демо |
| projects.code | Code | Kod | Код |
| experience.title | Experience | Tajriba | Опыт работы |
| experience.present | Present | Hozirgacha | По настоящее время |
| skills.title | Skills | Koʻnikmalar | Навыки |
| contact.title | Let’s work together | Keling, birga ishlaymiz | Давайте работать вместе |
| contact.text | I’m open to new opportunities. The fastest way to reach me is email or Telegram. | Yangi takliflarga ochiqman. Men bilan bogʻlanishning eng tez yoʻli — email yoki Telegram. | Открыт к новым предложениям. Быстрее всего со мной можно связаться по email или в Telegram. |
| contact.copy | Copy email | Emailni nusxalash | Скопировать email |
| contact.copied | Copied! | Nusxalandi! | Скопировано! |
| footer.rights | All rights reserved. | Barcha huquqlar himoyalangan. | Все права защищены. |
| notFound.title | Page not found | Sahifa topilmadi | Страница не найдена |
| notFound.back | Back to home | Bosh sahifaga qaytish | На главную |

- [ ] **Step 1: Write the failing message-parity test**

```ts
// src/lib/messages.test.ts
const flatKeys = (o: object, p = ''): string[] => /* recursive dotted keys */;
test.each(['uz', 'ru'])('%s has exactly the en key set', (l) => {
  expect(flatKeys(load(l)).sort()).toEqual(flatKeys(load('en')).sort());
});
test('uz copy uses no ASCII apostrophe', () => {
  expect(JSON.stringify(load('uz'))).not.toMatch(/[a-z]'[a-z]/i);
});
```

- [ ] **Step 2: Write the failing e2e tests**

```ts
// e2e/i18n.spec.ts — each test uses a fresh context with extraHTTPHeaders
['ru-RU,ru;q=0.9' -> '/ru', 'de-DE,de;q=0.9,en;q=0.8' -> '/en', 'tr-TR' -> '/uz', 'uz-UZ' -> '/uz']
  goto('/') ; expect(page).toHaveURL(new RegExp(`${expected}$`)); expect(html lang).toBe(locale)
test('remembers chosen locale'): goto('/en') then goto('/') with Accept-Language 'ru' -> URL ends '/en'
test('unknown path is a localized 404'): goto('/en/nope') -> response.status() === 404, heading 'Page not found'
test('unknown locale prefix 404s'): goto('/fr') with Accept-Language 'en' -> final status 404, heading 'Page not found'
```

- [ ] **Step 3: Run both to verify they fail**

Run: `npm test` then `npm run test:e2e -- e2e/i18n.spec.ts`
Expected: FAIL (message files and locale routes missing).

- [ ] **Step 4: Implement routing, request config, proxy, layouts, 404 pages and the three message files**

Follow next-intl's official App Router setup for the installed version. `[locale]/page.tsx` may render a temporary `<h1>` with `hero.role` until Task 6. `[...rest]/page.tsx` just calls `notFound()`; `[locale]/not-found.tsx` shows `notFound.title` and a `Link` home with `notFound.back`. Root `src/app/layout.tsx` returns `children`; root `not-found.tsx` is a minimal English fallback with its own `<html lang="en">`.

- [ ] **Step 5: Run both to verify they pass**

Run: `npm test && npm run test:e2e -- e2e/i18n.spec.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(i18n): add uz/ru/en routing, locale detection and localized 404"
```

---

### Task 3: Design tokens, fonts and theme switching

**Files:**
- Create: `src/components/layout/ThemeProvider.tsx`, `src/components/layout/ThemeToggle.tsx`, `e2e/theme.spec.ts`
- Modify: `src/app/globals.css`, `src/app/[locale]/layout.tsx`

**Interfaces:**
- Produces Tailwind colour utilities `bg-bg`, `bg-surface`, `border-border`, `text-fg`, `text-muted`, `text-success`; font utilities `font-sans` (Inter), `font-mono` (JetBrains Mono); CSS classes `.bg-grid` (32px grid of `--grid-line`), `.text-gradient` (`--text-grad-from → --text-grad-to`, clipped to text), `.btn-gradient` (`#6c47ff → #1f6fd6`); variant `dark:` bound to `.dark` (`@custom-variant dark (&:where(.dark, .dark *));`).
- `<ThemeToggle />` — button whose `aria-label` is `theme.toLight` while dark and `theme.toDark` while light.

Token values: `.dark` uses the Global Constraints colours plus `--grid-line: rgba(255,255,255,.035)`. `:root`/`.light`: bg `#fafafc`, surface `#ffffff`, border `#e4e4ec`, text `#0f0f17`, muted `#5b5b6b`, `--grid-line: rgba(15,15,23,.05)`, glow `rgba(124,92,255,.18)`, gradient text `#6c47ff → #1f6fd6`. Map them through `@theme inline`.

- [ ] **Step 1: Write the failing e2e test**

```ts
// e2e/theme.spec.ts
test('dark by default, toggles to light and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });      // OS preference must be ignored
  await page.goto('/en');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/light/);
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm run test:e2e -- e2e/theme.spec.ts`
Expected: FAIL (no toggle).

- [ ] **Step 3: Implement tokens, fonts and theming**

`npm i next-themes lucide-react`. `ThemeProvider` wraps next-themes with `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`, `disableTransitionOnChange`. Load fonts in `[locale]/layout.tsx` as CSS variables `--font-inter`, `--font-jetbrains`. Body: `bg-bg text-fg font-sans antialiased`. Render `ThemeToggle` temporarily in the page until the header lands in Task 5. ThemeToggle avoids a hydration mismatch (render after mount).

- [ ] **Step 4: Run to verify it passes**

Run: `npm run test:e2e -- e2e/theme.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(theme): add design tokens, fonts and persistent dark/light toggle"
```

---

### Task 4: Content model, sample content and helpers

**Files:**
- Create: `src/content/{types,profile,projects,experience,skills,index}.ts`, `src/lib/content.ts`, `src/lib/content.test.ts`, `src/lib/nav.ts`, `src/lib/nav.test.ts`, `src/lib/content-integrity.test.ts`, `src/config/site.ts`, `public/projects/*.svg`, `scripts/make-placeholder-cv.mjs`, `public/cv/cv-{uz,ru,en}.pdf`

**Interfaces:**
- Consumes: `Locale` from `@/i18n/routing`.
- Produces (`src/content/types.ts`):
```ts
export type Localized<T = string> = Record<Locale, T>;
export interface Profile { name: string; intro: Localized; openToWork: boolean; email: string; cv: Record<Locale, string>; stack: string[]; }
export interface Project { slug: string; title: string; description: Localized; image: string; stack: string[]; liveUrl?: string; repoUrl?: string; featured: boolean; }
export interface ExperienceItem { company: string; role: Localized; start: string; end: string | null; achievements: Localized<string[]>; } // dates 'YYYY-MM'
export interface SkillGroup { id: string; title: Localized; items: string[]; }
export interface ContactLink { kind: 'email' | 'telegram' | 'linkedin' | 'github'; label: string; href: string; }
```
- `src/content/index.ts` exports `profile: Profile`, `projects: Project[]`, `experience: ExperienceItem[]`, `skills: SkillGroup[]`, `contacts: ContactLink[]`.
- `src/lib/content.ts`: `localize<T>(value: Localized<T>, locale: Locale): T`; `formatPeriod(start: string, end: string | null, locale: Locale, presentLabel: string): string` (Intl `{ month: 'short', year: 'numeric' }`, joined with `' — '`); `splitProjects(list: Project[]): { featured: Project[]; rest: Project[] }`.
- `src/lib/nav.ts`: `type SectionId = 'projects' | 'experience' | 'skills' | 'contact'`; `buildNavItems(opts: { hasExperience: boolean }): { id: SectionId; href: `#${SectionId}` }[]`.
- `src/config/site.ts`: `siteConfig = { url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com' }`.

Sample content: `profile.name = 'Ism Familiya'`, email `hello@example.com`, `cv` → `/cv/cv-uz.pdf`, `/cv/cv-ru.pdf`, `/cv/cv-en.pdf`, stack `['React', 'TypeScript', 'Next.js', 'Tailwind CSS']`; 4 projects (2 `featured`, one with no `liveUrl`), images `/projects/<slug>.svg` (simple gradient SVGs, 1200×750); 2 experience items (one with `end: null`); 3 skill groups (Core / Styling / Tooling); 4 contacts (`mailto:`, `https://t.me/…`, `https://linkedin.com/in/…`, `https://github.com/…`, all example handles). Every localized string written in all three languages.

- [ ] **Step 1: Write the failing unit tests**

```ts
// src/lib/content.test.ts
expect(localize({ uz: 'a', ru: 'b', en: 'c' }, 'ru')).toBe('b');
expect(formatPeriod('2023-03', null, 'en', 'Present')).toBe('Mar 2023 — Present');
expect(formatPeriod('2021-06', '2023-02', 'en', 'Present')).toBe('Jun 2021 — Feb 2023');
expect(formatPeriod('2023-03', null, 'ru', 'По настоящее время')).toMatch(/2023.* — По настоящее время$/);
expect(splitProjects([f1, r1, f2]).featured.map(p => p.slug)).toEqual(['f1', 'f2']);
// src/lib/nav.test.ts
expect(buildNavItems({ hasExperience: true }).map(i => i.id)).toEqual(['projects', 'experience', 'skills', 'contact']);
expect(buildNavItems({ hasExperience: false }).map(i => i.id)).toEqual(['projects', 'skills', 'contact']);
// src/lib/content-integrity.test.ts (reads files with fs)
unique project slugs; featured count between 1 and 2;
every project.image and every profile.cv[locale] exists under public/;
liveUrl/repoUrl and non-email contacts start with 'https://'; email contact starts with 'mailto:';
experience dates match /^\d{4}-(0[1-9]|1[0-2])$/ and start <= end when end is set.
```

- [ ] **Step 2: Run to verify they fail**

Run: `npm test`
Expected: FAIL (modules missing).

- [ ] **Step 3: Implement types, sample content, helpers, SVGs and the CV script**

`scripts/make-placeholder-cv.mjs` writes a minimal valid one-page PDF per locale with the text `CV placeholder (UZ) — replace with your CV` (byte offsets computed in the script, no dependency). Run it once with `node scripts/make-placeholder-cv.mjs` and commit the PDFs.

- [ ] **Step 4: Run to verify they pass**

Run: `npm test && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(content): add typed content model, sample data and helpers"
```

---

### Task 5: Layout shell (header, language switcher, mobile menu, footer)

**Files:**
- Create: `src/components/ui/{Button,Chip,SectionHeading}.tsx`, `src/components/layout/{LocaleSwitcher,Header,MobileMenu,Footer}.tsx`, `e2e/layout.spec.ts`
- Modify: `src/app/[locale]/layout.tsx` (skip link, header, `<main id="main">`, footer), `src/app/[locale]/page.tsx` (empty section anchors with ids from `buildNavItems`, so links resolve)

**Interfaces:**
- Consumes: `buildNavItems`, `experience`, `profile`, `contacts`, `ThemeToggle`, navigation helpers.
- Produces: `<Button href variant="primary" | "outline" external? download?>` (renders `<a>`; primary uses `.btn-gradient` + white text); `<Chip>` (mono, surface bg, border); `<SectionHeading id title subtitle?>` (renders `<h2>`); `<LocaleSwitcher />` shows `UZ · RU · EN`, current one `aria-current="true"`, each a link to the same path in another locale **preserving `window.location.hash`**; `<Header />` sticky, gets a blurred surface background after `scrollY > 8`; logo `<ism />` in mono with the brand gradient; `LocaleSwitcher` and `ThemeToggle` stay visible in the header at every width; below `md` only the section links collapse behind a button labelled `nav.menu` opening `<MobileMenu />` (animated with Motion, closes on link click and `Escape`); `<Footer />` shows `© {year} {profile.name}. {footer.rights}` and contact icons.
- Skip link: first focusable element, text `nav.skip`, targets `#main`.

- [ ] **Step 1: Write the failing e2e tests**

```ts
// e2e/layout.spec.ts
test('switching locale keeps the section hash'): goto('/uz#projects'); click link 'RU' in header -> URL matches /\/ru#projects$/, html lang 'ru'
test('first Tab focuses the skip link'): goto('/en'); keyboard Tab -> focused element has text 'Skip to content'
test('mobile menu opens and closes'): viewport 390x844, goto('/en'); click 'Menu' -> link 'Projects' visible; press Escape -> hidden
for each locale at viewport 320x640: goto(`/${l}`) -> document.documentElement.scrollWidth <= window.innerWidth
test('experience link present when experience exists'): goto('/en') -> header nav has link 'Experience'
```

- [ ] **Step 2: Run to verify they fail**

Run: `npm run test:e2e -- e2e/layout.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Implement the primitives, header, switcher, mobile menu, footer and skip link**

`npm i motion`. Experience nav item comes from `buildNavItems({ hasExperience: experience.length > 0 })`. Move `ThemeToggle` from the page into the header.

- [ ] **Step 4: Run to verify they pass**

Run: `npm run test:e2e -- e2e/layout.spec.ts e2e/theme.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(layout): add header, locale switcher, mobile menu and footer"
```

---

### Task 6: Hero section and scroll reveal

**Files:**
- Create: `src/components/sections/{Hero,HeroGlow}.tsx`, `src/components/ui/{Reveal,RevealObserver}.tsx`, `e2e/hero.spec.ts`
- Modify: `src/app/globals.css` (reveal rules), `src/app/[locale]/layout.tsx` (inline head script, `RevealObserver`), `src/app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `profile`, `localize`, `Button`, `Chip`.
- Produces: `<Reveal delay?: number>` → `<div data-reveal style="--reveal-delay:{delay}ms">`; `<RevealObserver />` (client, mounted once) adds class `is-visible` to `[data-reveal]` elements entering the viewport (threshold 0.15, unobserve after).

Reveal mechanism (decided, so content never hides without JS): an inline `<script>` in `<head>` adds class `js` to `<html>` before paint. CSS hides only under `@media (prefers-reduced-motion: no-preference) { .js [data-reveal]:not(.is-visible) { opacity: 0; transform: translateY(16px); } }` with a 600ms ease-out transition honouring `--reveal-delay`. No `js` class or reduced motion → always visible.

Hero content: success badge (`hero.badge`, pulsing green dot; only when `profile.openToWork`), `<h1>` = `hero.greeting` with `{name}` + line break + `hero.role` wrapped in `.text-gradient`, intro `localize(profile.intro)`, `Button` primary `hero.cv` → `profile.cv[locale]` with `download`, `Button` outline `hero.contact` → `#contact`, `profile.stack` as `Chip`s. Background: `.bg-grid` plus `HeroGlow`.
`HeroGlow` (client): a radial glow (`--glow`) resting top-right; when `matchMedia('(pointer: fine)')` matches and `useReducedMotion()` is false, it follows the pointer inside the hero with a Motion spring (stiffness ~60, damping ~20). `aria-hidden`.

- [ ] **Step 1: Write the failing e2e tests**

```ts
// e2e/hero.spec.ts
test('hero shows name, role and CV for each locale'): for l of locales: goto(`/${l}`);
  h1 contains 'Ism Familiya'; CV link href === `/cv/cv-${l}.pdf`; request(href).status === 200
test('content visible without JavaScript'): browser.newContext({ javaScriptEnabled: false }); goto('/en');
  h1 visible; every [data-reveal] has computed opacity '1'
test('content visible with reduced motion'): emulateMedia({ reducedMotion: 'reduce' }); goto('/en');
  every [data-reveal] has computed opacity '1' without scrolling
test('Get in touch goes to contact'): click 'Get in touch' -> URL ends '#contact'
```

- [ ] **Step 2: Run to verify they fail**

Run: `npm run test:e2e -- e2e/hero.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Implement Hero, HeroGlow, Reveal, RevealObserver, head script and CSS**

- [ ] **Step 4: Run to verify they pass**

Run: `npm run test:e2e -- e2e/hero.spec.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(hero): add hero section, cursor glow and scroll reveal"
```

---

### Task 7: Projects section

**Files:**
- Create: `src/components/sections/{Projects,ProjectCard}.tsx`, `src/components/sections/ProjectCard.test.tsx`, `e2e/projects.spec.ts`
- Modify: `src/app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `projects`, `splitProjects`, `localize`, `Chip`, `SectionHeading`, `Reveal`.
- Produces: `<ProjectCard project: Project locale: Locale />` — `<article>` with `next/image` (`unoptimized` when `src` ends in `.svg`), `<h3>` title, localized description, stack chips, "featured" label (`projects.featured`) when featured, `projects.live` link only if `liveUrl`, `projects.code` link only if `repoUrl`; both open in a new tab with `rel="noopener noreferrer"`. Hover: border brightens and image scales ~1.03 (CSS; none under reduced motion). `<Projects locale />` — `SectionHeading id="projects"`; featured cards in a 2-column large row (`md:`), rest in a 3-column grid (`lg:`), single column on mobile.

- [ ] **Step 1: Write the failing component test**

```tsx
// src/components/sections/ProjectCard.test.tsx  (@vitest-environment jsdom, wrapped in NextIntlClientProvider locale="en" messages={en})
renders title, en description and each stack chip;
project without liveUrl -> queryByRole('link', { name: 'Live demo' }) is null;
code link href === repoUrl, target '_blank', rel contains 'noopener';
featured project shows 'Featured', non-featured does not.
```
(Mock `next/image` with a plain `img` if needed.)

- [ ] **Step 2: Write the failing e2e test**

```ts
// e2e/projects.spec.ts
goto('/uz') -> section#projects has 4 <article>; heading 'Loyihalar';
the 'Saytni koʻrish' links count === number of sample projects with liveUrl (3)
```

- [ ] **Step 3: Run both to verify they fail**

Run: `npm test -- ProjectCard && npm run test:e2e -- e2e/projects.spec.ts`
Expected: FAIL.

- [ ] **Step 4: Implement ProjectCard and Projects**

- [ ] **Step 5: Run both to verify they pass**

Run: `npm test && npm run test:e2e -- e2e/projects.spec.ts e2e/hero.spec.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(projects): add featured and regular project cards"
```

---

### Task 8: Experience, Skills and Contact sections

**Files:**
- Create: `src/components/sections/{Experience,Skills,Contact,CopyEmailButton}.tsx`, `src/components/sections/CopyEmailButton.test.tsx`, `e2e/sections.spec.ts`
- Modify: `src/app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `experience`, `skills`, `contacts`, `profile`, `formatPeriod`, `localize`, `SectionHeading`, `Chip`, `Button`, `Reveal`.
- Produces: `<Experience locale />` — renders `null` when `experience.length === 0`; otherwise `SectionHeading id="experience"` and a vertical timeline (`<ol>`): role, company, `formatPeriod(start, end, locale, t('experience.present'))`, achievements list. `<Skills locale />` — `id="skills"`, one block per group with `Chip`s. `<Contact locale />` — `id="contact"`, `contact.title`, `contact.text`, the email as a visible `mailto:` link + `<CopyEmailButton email />`, the other contacts as icon links (new tab), and the CV `Button` again. `<CopyEmailButton email: string />` — on click awaits `navigator.clipboard.writeText(email)`; on success label becomes `contact.copied` for 2000 ms (announced via `aria-live="polite"`); if the API is missing or rejects: no throw, label stays `contact.copy`.

- [ ] **Step 1: Write the failing component test**

```tsx
// src/components/sections/CopyEmailButton.test.tsx  (@vitest-environment jsdom, NextIntlClientProvider en)
with navigator.clipboard.writeText mocked -> click -> called with 'hello@example.com', text 'Copied!'
with navigator.clipboard undefined -> click does not throw, text stays 'Copy email'
with writeText rejecting -> text stays 'Copy email'
```

- [ ] **Step 2: Write the failing e2e test**

```ts
// e2e/sections.spec.ts
goto('/ru') -> #experience has 2 list items, one ending with 'По настоящее время';
#skills shows 3 group headings; #contact has link href 'mailto:hello@example.com' and a CV link to '/cv/cv-ru.pdf';
header nav links 'Проекты','Опыт','Навыки','Контакты' each scroll to an existing section id
```

- [ ] **Step 3: Run both to verify they fail**

Run: `npm test -- CopyEmailButton && npm run test:e2e -- e2e/sections.spec.ts`
Expected: FAIL.

- [ ] **Step 4: Implement Experience, Skills, Contact and CopyEmailButton**

- [ ] **Step 5: Run everything to verify it passes**

Run: `npm test && npm run test:e2e`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(sections): add experience timeline, skills and contact"
```

---

### Task 9: SEO, sharing previews, sitemap and robots

**Files:**
- Create: `src/app/[locale]/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `e2e/seo.spec.ts`
- Modify: `src/app/[locale]/layout.tsx` (`generateMetadata`)

**Interfaces:**
- Consumes: `siteConfig`, `profile`, messages `meta.*`, `hero.role`.
- `generateMetadata({ params })`: `metadataBase: new URL(siteConfig.url)`, `title: t('meta.title', { name })`, `description: t('meta.description')`, `alternates: { canonical: `/${locale}`, languages: { uz: '/uz', ru: '/ru', en: '/en', 'x-default': '/' } }`, `openGraph` (type `website`, `locale` `uz_UZ`/`ru_RU`/`en_US`, siteName = name), `twitter: { card: 'summary_large_image' }`.
- `opengraph-image.tsx`: `ImageResponse` 1200×630, dark bg with grid and glow, name, localized `hero.role`; `generateStaticParams` over locales. Load Inter from `@fontsource/inter` `.woff` files (latin, latin-ext, cyrillic, weight 700) via `fs` so Cyrillic renders (`npm i @fontsource/inter`).
- `sitemap.ts`: one entry per locale `${url}/${l}` with `alternates.languages`. `robots.ts`: allow all, `sitemap: ${url}/sitemap.xml`.

- [ ] **Step 1: Write the failing e2e test**

```ts
// e2e/seo.spec.ts
goto('/en') -> title === 'Ism Familiya — Frontend Developer';
link[rel=canonical] href ends '/en'; link[rel=alternate][hreflang=uz|ru|en] hrefs end '/uz' '/ru' '/en'; hreflang x-default exists;
meta[property="og:image"] content -> request returns 200 with content-type image/png;
request('/sitemap.xml') body contains '/uz', '/ru', '/en'; request('/robots.txt') contains 'Sitemap:'
goto('/ru') -> title === 'Ism Familiya — Frontend-разработчик'
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm run test:e2e -- e2e/seo.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Implement metadata, OG image, sitemap and robots**

- [ ] **Step 4: Run to verify it passes, and eyeball the ru OG image**

Run: `npm run test:e2e -- e2e/seo.spec.ts`, then open `/ru/opengraph-image` in a browser.
Expected: PASS; Cyrillic text renders (no boxes).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(seo): add per-locale metadata, OG images, sitemap and robots"
```

---

### Task 10: Quality gate, CI and README

**Files:**
- Create: `e2e/a11y.spec.ts`, `.github/workflows/ci.yml`, `README.md` (replace scaffold one)

**Interfaces:**
- Consumes: everything above.

- [ ] **Step 1: Write the accessibility and console tests**

```ts
// e2e/a11y.spec.ts
for each locale × theme ('dark', 'light' — set localStorage 'theme' via addInitScript):
  goto(`/${l}`); AxeBuilder.analyze() -> violations with impact 'serious' or 'critical' === []
for each locale: collect page 'console' errors and 'pageerror' during load -> none (catches next-intl MISSING_MESSAGE and hydration errors)
```

- [ ] **Step 2: Run and fix any findings**

Run: `npm run test:e2e -- e2e/a11y.spec.ts`
Expected: PASS (fix the components if not; never weaken the assertions).

- [ ] **Step 3: Lighthouse check (manual verification)**

With `npm run build && npm run start -- --port 3100` running, set `CHROME_PATH` to Playwright's Chromium and run per locale:
`npx lighthouse http://localhost:3100/uz --form-factor=mobile --screenEmulation.mobile --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new" --quiet --output=json --output-path=./lh-uz.json`
Expected: every category score ≥ 0.95. Fix regressions; do not commit the JSON reports (add `lh-*.json` to `.gitignore`).

- [ ] **Step 4: Add CI**

`.github/workflows/ci.yml`: on `push` and `pull_request`; ubuntu-latest; `actions/setup-node` with `node-version: 26` and npm cache; `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npx playwright install --with-deps chromium`, `npm run test:e2e` (its webServer builds the app); upload the Playwright report on failure.

- [ ] **Step 5: Write the README**

In English (it faces employers on GitHub): what it is, stack, scripts, how to edit content (`src/content/*`, messages), how to replace CVs (`public/cv/`) and project images (`public/projects/`), `NEXT_PUBLIC_SITE_URL`, deploying to Vercel. Include a short Uzbek section "Kontentni qanday almashtirish kerak" for the owner.

- [ ] **Step 6: Full verification**

Run: `npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`
Expected: all exit 0.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: add accessibility checks, CI workflow and README"
```
