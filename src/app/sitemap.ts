import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "@/config/seo";

// `output: "export"` needs every route generated at build time.
export const dynamic = "force-static";

// No lastmod: a build date on every page would claim every page changed on
// every deploy, and search engines learn to ignore a lastmod that lies.
export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    priority,
  }));
}
