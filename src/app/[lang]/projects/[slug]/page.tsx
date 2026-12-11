import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { loadProject, ProjectBody, ProjectLinks } from "@/components/project/project-detail";
import { Shell } from "@/components/layout/shell";
import { projects as listed } from "@/content/projects";
import { site } from "@/content/site";
import { locales } from "@/lib/locales";
import { projectSlug } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Curated projects are prerendered; tagged repositories render on first visit.
export function generateStaticParams() {
  return listed.map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project, slug } = await loadProject((await params).slug);
  const path = `/projects/${slug}`;
  return {
    title: `${project.title} · ${site.name}`,
    description: project.description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: { title: project.title, description: project.description, url: `/${locale}${path}` },
  };
}

/** One project as a full page (direct visit, refresh, shared link). From the site it opens as a popup. */
export default async function ProjectPage({ params }: Props) {
  const d = await loadProject((await params).slug);
  return (
    <Shell t={d.t} locale={d.locale} path={`/projects/${d.slug}`} page="projects">
      <PageHero back={{ href: `/${d.locale}#projects`, label: d.t.projects.allProjects }} title={d.project.title} lead={d.project.description}>
        <ProjectLinks project={d.project} info={d.info} t={d.t} />
      </PageHero>
      <ProjectBody {...d} />
    </Shell>
  );
}
