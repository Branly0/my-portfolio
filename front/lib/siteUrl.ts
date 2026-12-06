// The site's public address, used for link previews, the sitemap and search engines.
// On Vercel (production and previews) everything points to the real domain, so Google never
// indexes a .vercel.app copy. Locally it uses localhost. NEXT_PUBLIC_SITE_URL overrides both.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL ? "https://www.nkemetia.me" : "http://localhost:3000");
