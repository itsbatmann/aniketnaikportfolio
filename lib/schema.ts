import { PROJECTS, type Project } from "@/lib/projects";
import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * Structured data for the site, one `@graph` per page so every `@id`
 * reference resolves inside the same block.
 *
 * - The home page is the ProfilePage: Person + WebSite + the list of work.
 * - Each case page is a WebPage about one CreativeWork, with a breadcrumb.
 *
 * Only facts the site already states are used. No dates (the project years
 * are placeholders), no ratings, no experience claims. Server-only: do not
 * import from client components.
 */

const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");
const ref = (id: string) => ({ "@id": id });
const caseUrl = (p: Project) => absoluteUrl(`/work/${p.slug}`);

const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: SITE_URL,
  jobTitle: SITE.role,
  description: SITE.description,
  // The headshot from the about section. It is drawn as a CSS background
  // there, which Google does not index as an image, so it is named here.
  image: absoluteUrl(SITE.portrait),
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.locality,
    addressCountry: "IN",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: SITE.college },
  knowsAbout: [
    "UI design",
    "UX design",
    "Design systems",
    "Front-end development",
    "Full-stack web development",
    "Next.js",
    "React",
    "GSAP",
    // The rest of the kit, as listed in the "Works in" line on the site.
    "Framer Motion",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "SQL",
    "Java",
    "Python",
  ],
  sameAs: [...SITE.socials],
};

/**
 * Google reads `WebSite.name` on the home page for the site name it prints
 * above a result — without it, a vercel.app address tends to show as "Vercel".
 */
const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  alternateName: [`${SITE.name} Portfolio`, "aniketnaik"],
  url: SITE_URL,
  inLanguage: "en",
  author: ref(PERSON_ID),
  publisher: ref(PERSON_ID),
};

const describe = (p: Project) => `${p.line} ${p.overview[0] ?? ""}`.trim();

const projectNode = (p: Project) => ({
  "@type": "CreativeWork",
  "@id": `${caseUrl(p)}#project`,
  name: p.title,
  description: describe(p),
  url: caseUrl(p),
  mainEntityOfPage: ref(`${caseUrl(p)}#webpage`),
  creator: ref(PERSON_ID),
  author: ref(PERSON_ID),
  keywords: p.stack.join(", "),
  inLanguage: "en",
  ...(p.cover ? { image: absoluteUrl(p.cover) } : {}),
  // The deployed site, where there is one.
  ...(p.href ? { sameAs: p.href } : {}),
});

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": absoluteUrl("/#profilepage"),
      url: SITE_URL,
      name: SITE.title,
      inLanguage: "en",
      isPartOf: ref(WEBSITE_ID),
      mainEntity: ref(PERSON_ID),
    },
    personNode,
    websiteNode,
    // The case pages are not linked from the home page itself (the cards go
    // to the live sites), so this list also tells crawlers they exist.
    {
      "@type": "ItemList",
      "@id": absoluteUrl("/#work"),
      name: `Selected work by ${SITE.name}`,
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: caseUrl(p),
        item: {
          "@type": "CreativeWork",
          "@id": `${caseUrl(p)}#project`,
          name: p.title,
          description: p.line,
          url: caseUrl(p),
          creator: ref(PERSON_ID),
        },
      })),
    },
  ],
};

export const caseGraph = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${caseUrl(p)}#webpage`,
      url: caseUrl(p),
      name: p.title,
      description: describe(p),
      inLanguage: "en",
      isPartOf: ref(WEBSITE_ID),
      breadcrumb: ref(`${caseUrl(p)}#breadcrumb`),
      mainEntity: ref(`${caseUrl(p)}#project`),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${caseUrl(p)}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: p.title, item: caseUrl(p) },
      ],
    },
    projectNode(p),
    personNode,
    websiteNode,
  ],
});
