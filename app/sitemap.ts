import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE, absoluteUrl } from "@/lib/site";

// Every page on the site is statically generated, so one build time stands in
// for `lastModified` across the board. There is no /work or /about route — the
// about and work sections both live on the home page — so only the case pages
// are enumerated below.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      // The headshot is a CSS background on the page, which Google Images
      // does not pick up on its own; listing it here gets it indexed.
      images: [absoluteUrl(SITE.portrait)],
    },
    ...PROJECTS.map((project) => ({
      url: absoluteUrl(`/work/${project.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
