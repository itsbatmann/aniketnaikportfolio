/**
 * The canonical origin, used for every absolute URL the site emits:
 * sitemap entries, the robots Sitemap line, and metadataBase.
 *
 * NEXT_PUBLIC_SITE_URL overrides it, so attaching a custom domain later is an
 * environment change rather than a code change. Any trailing slash is stripped
 * — the sitemap builds paths by concatenation and `//about` is a different URL
 * to a crawler.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aniketnaik.vercel.app"
).replace(/\/+$/, "");

/** Absolute URL for a site-root-relative path. */
export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * One source of truth for the identity the site claims, shared by the metadata
 * in every route and by the JSON-LD in the root layout. Search engines treat a
 * name/role that differs between the two as a weaker signal, so they are not
 * written out twice.
 */
/* ── YOUR DETAILS ──────────────────────────────────────────────────────
 * These three are the only placeholders left on the site. Paste the real
 * ones here and everything picks them up: the links in the footer, the
 * mailto, and the `sameAs` profiles in the structured data that tell Google
 * these accounts are the same person.
 */
const LINKEDIN = "https://www.linkedin.com/in/aniket--naik/";
const GITHUB = "https://github.com/itsbatmann";
const EMAIL = "aniketttnaik@gmail.com";
/* ──────────────────────────────────────────────────────────────────── */

export const SITE = {
  name: "Aniket Naik",
  /** Used for `og:site_name` and the `title.template` suffix. */
  shortName: "Aniket Naik",
  role: "UI/UX designer and full-stack web developer",
  /**
   * The home page <title>: name first, then the role and the city, which is
   * how a recruiter searches ("full-stack developer Mumbai"). Kept near 60
   * characters so Google shows it whole.
   */
  title: "Aniket Naik — UI/UX Designer & Full-Stack Developer in Mumbai",
  /** The headshot, also handed to Google in the Person data and the sitemap. */
  portrait: "/portrait.png",
  /** Stated on the about section; corroborates the person in structured data. */
  college: "DG Ruparel College of Arts, Commerce and Science",
  locality: "Mumbai",
  country: "India",
  /**
   * The home page description. It opens with the line the site should be
   * introduced by in search results, so keep that sentence first. The name and
   * the two terms someone would actually search ("UI/UX designer",
   * "full-stack developer") are carried by the title above, so the second
   * sentence is free to say what the work is. Kept under 160 characters.
   */
  description:
    "I’m a part-time designer and a full-time developer in Mumbai. I design interfaces, bring them to life with motion and build them with Next.js and GSAP.",
  email: EMAIL,
  linkedin: LINKEDIN,
  github: GITHUB,
  /**
   * Profiles that corroborate the same person. `sameAs` is how a search engine
   * links this site to an existing entity, so these must be the real accounts.
   */
  socials: [LINKEDIN, GITHUB],
} as const;
