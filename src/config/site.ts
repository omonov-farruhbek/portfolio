type SiteEnv = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
};

/**
 * Public URL of the deployed site: NEXT_PUBLIC_SITE_URL when set, otherwise the Vercel production
 * domain, otherwise a placeholder. Never ends with a slash, so `${url}/${path}` stays clean.
 */
export function resolveSiteUrl(env: SiteEnv): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const url = explicit || (vercel ? `https://${vercel}` : "https://example.com");
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  /** Used for canonical links, OG images and the sitemap (server-only: read at build and request time). */
  url: resolveSiteUrl({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  }),
};
