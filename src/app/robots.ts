import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/seo";

// `output: "export"` needs every route generated at build time.
export const dynamic = "force-static";

// Cloudflare's managed robots.txt adds its content-signal comments above
// this; until now that comment block was the whole file, with no Sitemap line.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
