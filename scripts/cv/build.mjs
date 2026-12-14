// Renders the CV in every locale to public/cv/cv-<locale>.pdf: `npm run cv`.
// Experience and project text come from src/content, the rest from ./content.ts.
// Needs Node 22.18+ (it imports the TypeScript content directly) and Playwright's Chromium.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { experience } from "../../src/content/experience.ts";
import { profile } from "../../src/content/profile.ts";
import { projects } from "../../src/content/projects.ts";
import { formatPeriod } from "../../src/lib/content.ts";
import { cv } from "./content.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const locales = ["uz", "ru", "en"];

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const link = (href, text = bare(href)) => `<a href="${escape(href)}">${escape(text)}</a>`;

/** Inter's latin and cyrillic faces, inlined so the PDF looks the same on any machine. */
function fontCss() {
  const require = createRequire(import.meta.url);
  const dir = dirname(require.resolve("@fontsource/inter/400.css"));
  return [400, 600, 700]
    .flatMap((weight) => {
      const css = readFileSync(join(dir, `${weight}.css`), "utf8");
      return ["latin", "cyrillic"].map((subset) => {
        const block = css.match(new RegExp(`/\\* inter-${subset}-${weight}-normal \\*/\\s*(@font-face \\{[^}]*\\})`))[1];
        const data = readFileSync(join(dir, "files", `inter-${subset}-${weight}-normal.woff2`)).toString("base64");
        return block.replace(/src: [^;]*;/, `src: url(data:font/woff2;base64,${data}) format('woff2');`);
      });
    })
    .join("\n");
}

const styles = `
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, sans-serif; font-size: 9.6pt; line-height: 1.42; color: #16161d; }
  a { color: inherit; text-decoration: none; }
  header { padding-bottom: 10pt; border-bottom: 1.5pt solid #6c47ff; }
  h1 { margin: 0; font-size: 21pt; font-weight: 700; letter-spacing: -0.02em; }
  .headline { margin: 2pt 0 6pt; font-size: 11pt; font-weight: 600; color: #6c47ff; }
  .contacts { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 2pt 12pt; color: #44444f; }
  h2 { margin: 13pt 0 6pt; font-size: 9.5pt; font-weight: 700; text-transform: uppercase; color: #6c47ff; }
  p { margin: 0; }
  .entry { margin-bottom: 8pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; align-items: baseline; }
  .title { font-weight: 600; font-size: 10.2pt; }
  .meta { color: #5b5b6b; white-space: nowrap; }
  .sub { color: #44444f; }
  ul.bullets { margin: 3pt 0 0; padding-left: 12pt; }
  ul.bullets li { margin: 1.5pt 0; }
  .stack { margin-top: 2pt; color: #5b5b6b; }
  .label { font-weight: 600; }
`;

function render(locale) {
  const t = (value) => value[locale];
  const period = (start, end) => formatPeriod(start, end, locale, t(cv.present));

  const contacts = [
    escape(cv.phone),
    link(`mailto:${profile.email}`, profile.email),
    link(`https://${cv.linkedin}`, cv.linkedin),
    link(`https://${cv.github}`, cv.github),
    escape(t(cv.location)),
  ];

  const jobs = experience.map(
    (job) => `
      <div class="entry">
        <div class="row">
          <span class="title">${escape(t(job.company))}</span>
          <span class="meta">${escape(period(job.start, job.end))}</span>
        </div>
        <div class="sub">${escape(t(job.role))}</div>
        <ul class="bullets">${t(job.achievements).map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
      </div>`,
  );

  const projectEntries = cv.projects.map((entry) => {
    const project = projects.find((p) => p.slug === entry.slug);
    if (!project) throw new Error(`scripts/cv/content.ts: unknown project "${entry.slug}"`);
    const url = entry.url === undefined ? project.liveUrl : entry.url;
    return `
      <div class="entry">
        <div class="row">
          <span><span class="title">${escape(project.title)}</span> <span class="sub">(${escape(entry.company)})</span>${
            url ? ` · ${link(url)}` : ""
          }</span>
          <span class="meta">${escape(period(entry.start, entry.end))}</span>
        </div>
        <p>${escape(t(project.description))}</p>
        <div class="stack">${escape(project.stack.join(", "))}</div>
      </div>`;
  });

  const education = cv.education.map(
    (item) => `
      <div class="row">
        <span><span class="label">${escape(t(item.title))}</span>, ${escape(t(item.school))}</span>
        <span class="meta">${escape(period(item.start, item.end))}</span>
      </div>`,
  );

  const skills = cv.skills.map(
    (group) => `<p><span class="label">${escape(t(group.label))}:</span> ${escape(t(group.items))}</p>`,
  );

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${escape(profile.name)} — CV</title>
<style>${fontCss()}${styles}</style>
</head>
<body>
  <header>
    <h1>${escape(profile.name)}</h1>
    <p class="headline">${escape(t(cv.headline))}</p>
    <ul class="contacts">${contacts.map((item) => `<li>${item}</li>`).join("")}</ul>
  </header>
  <h2>${escape(t(cv.headings.summary))}</h2>
  <p>${escape(t(cv.summary))}</p>
  <h2>${escape(t(cv.headings.experience))}</h2>
  ${jobs.join("")}
  <h2>${escape(t(cv.headings.projects))}</h2>
  ${projectEntries.join("")}
  <h2>${escape(t(cv.headings.education))}</h2>
  ${education.join("")}
  <h2>${escape(t(cv.headings.skills))}</h2>
  ${skills.join("")}
  <h2>${escape(t(cv.headings.languages))}</h2>
  <p>${escape(t(cv.languages))}</p>
</body>
</html>`;
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const locale of locales) {
    const target = profile.cv[locale];
    await page.setContent(render(locale), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: join(root, "public", target), format: "A4", preferCSSPageSize: true, printBackground: true });
    console.log(`${locale}: public${target}`);
  }
} finally {
  await browser.close();
}
