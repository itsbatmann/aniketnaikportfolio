import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// A portfolio has nothing to hide from crawlers, including AI search bots.
// `/_next/` must stay open: it holds the CSS, JS and fonts Google needs to
// render the page — blocking it makes Googlebot see an unstyled page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
