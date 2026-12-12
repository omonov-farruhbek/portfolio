import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { profile } from "@/content";
import { routing } from "@/i18n/routing";

export const alt = `${profile.name} — Frontend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Inter Bold with Latin, Latin Extended (oʻ, gʻ) and Cyrillic glyphs, so every locale renders without boxes.
// The renderer keeps one font per family name, so each subset gets its own family and they form a fallback chain.
const fontDir = join(process.cwd(), "node_modules/@fontsource/inter/files");
const subsets = ["latin", "latin-ext", "cyrillic"] as const;
const family = (subset: (typeof subsets)[number]) => `Inter ${subset}`;
const loadFonts = () =>
  Promise.all(subsets.map((subset) => readFile(join(fontDir, `inter-${subset}-700-normal.woff`))));

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "hero" });
  const fonts = await loadFonts();
  const logo = profile.name.split(" ")[0].toLowerCase();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: "#09090d",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(124,92,255,0.55), transparent 45%), radial-gradient(circle at 10% 110%, rgba(58,168,255,0.35), transparent 40%)",
        color: "#e9e9f1",
        fontFamily: subsets.map(family).join(", "),
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: "#b9a8ff" }}>{`<${logo} />`}</div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            color: "#b4f5c8",
            border: "1px solid rgba(52,199,89,0.4)",
            background: "rgba(52,199,89,0.12)",
            borderRadius: 999,
            padding: "8px 20px",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#34c759" }} />
          {t("badge")}
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 28, letterSpacing: -2 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700, color: "#8b6cff", letterSpacing: -1 }}>
          {t("role")}
        </div>
      </div>

      <div style={{ display: "flex", width: "100%", height: 8, borderRadius: 999, background: "linear-gradient(90deg, #7c5cff, #3aa8ff)" }} />
    </div>,
    {
      ...size,
      fonts: fonts.map((data, i) => ({ name: family(subsets[i]), data, weight: 700 as const, style: "normal" as const })),
    },
  );
}
