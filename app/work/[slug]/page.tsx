import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import Contact from "@/components/Contact";
import { PROJECTS, getProject } from "@/lib/projects";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { caseGraph } from "@/lib/schema";

/** Trim to what Google shows (~155 chars), at a word boundary. */
function snippet(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—-]+$/, "")}…`;
}

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};

  // The one-line summary is too thin to serve as a search snippet on its own,
  // so the description is built from the line plus the first paragraph of the
  // case copy and clipped at a word boundary to what Google will display.
  const description = snippet(
    `${project.line} ${project.overview[0] ?? ""}`,
  );
  const url = `/work/${project.slug}`;

  return {
    // Bare title — the root layout's template appends the site name.
    title: `${project.title} — ${project.scope} case study`,
    description,
    alternates: { canonical: url },
    // A page-level openGraph replaces the root one wholesale, so the site
    // name, locale and the shared card image are restated here.
    openGraph: {
      type: "article",
      siteName: SITE.shortName,
      locale: "en_US",
      url,
      title: `${project.title} — ${SITE.name}`,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${project.title} — ${SITE.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${SITE.name}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  return (
    <main>
      <JsonLd data={caseGraph(PROJECTS[index])} />
      <ProjectDetail
        project={PROJECTS[index]}
        next={PROJECTS[(index + 1) % PROJECTS.length]}
      />
      <Contact />
    </main>
  );
}
