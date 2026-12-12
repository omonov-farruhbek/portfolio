import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "./site";

describe("resolveSiteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL without trailing slashes", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://farrux.dev//" })).toBe("https://farrux.dev");
  });

  it("prefers NEXT_PUBLIC_SITE_URL over the Vercel domain", () => {
    expect(
      resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://farrux.dev", VERCEL_PROJECT_PRODUCTION_URL: "farrux.vercel.app" }),
    ).toBe("https://farrux.dev");
  });

  it("falls back to Vercel's production domain over https", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "farrux.vercel.app" })).toBe("https://farrux.vercel.app");
  });

  it("ignores blank values and falls back to example.com", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "  ", VERCEL_PROJECT_PRODUCTION_URL: "" })).toBe("https://example.com");
    expect(resolveSiteUrl({})).toBe("https://example.com");
  });
});
