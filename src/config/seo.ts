import type { Metadata } from "next";

/**
 * The one public origin. Lowercase on purpose: canonical URLs, og:url and the
 * sitemap must all agree, and `NoteDoctor.AI` in one place and
 * `notedoctor.ai` in another reads as two URLs to a crawler.
 */
export const SITE_URL = "https://notedoctor.ai";
export const SITE_NAME = "NoteDoctor.AI";

/** The app, where sign-in, sign-up and API keys live. */
export const APP_URL = "https://app.notedoctor.ai";

/**
 * Every page in the sitemap. A page that is not listed here is not
 * advertised to search engines, so add new public pages to it.
 */
export const SITE_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/pricing/", priority: 0.9 },
  { path: "/for-you/", priority: 0.8 },
  { path: "/developers/", priority: 0.8 },
  { path: "/developers/mcp/", priority: 0.7 },
  { path: "/contact/", priority: 0.5 },
];

/** 1200x630, used for both Open Graph and the large Twitter card. */
const SHARE_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "NoteDoctor.AI: AI-powered prior authorization screening",
};

/**
 * Metadata for one page: title, description, canonical URL, and the Open
 * Graph and Twitter fields that repeat them.
 *
 * The share image is set on every page, not left to Next.js file-based
 * `opengraph-image.jpg`: a page that sets its own `openGraph` drops the
 * file-based image, so most pages ended up with none.
 *
 * `path` ends in a slash because `trailingSlash: true` serves every page
 * there; a canonical without it would point at a redirect.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
