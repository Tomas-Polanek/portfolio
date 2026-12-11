import { loadProject, ProjectBody, ProjectLinks } from "@/components/project/project-detail";
import { ProjectModal } from "@/components/project/project-modal";
import { projects as listed } from "@/content/projects";
import { projectSlug } from "@/lib/projects";

// Same prerendered set as the full project page.
export function generateStaticParams() {
  return listed.map((p) => ({ slug: projectSlug(p) }));
}

/** A project link followed inside the site opens here, over the page; the URL still changes. */
export default async function ProjectPopup({ params }: { params: Promise<{ slug: string }> }) {
  const d = await loadProject((await params).slug);
  return (
    <ProjectModal title={d.project.title} closeLabel={d.t.projects.closeShot}>
      <p className="v2-muted mt-3 max-w-2xl leading-relaxed">{d.project.description}</p>
      <div className="mt-5">
        <ProjectLinks project={d.project} info={d.info} t={d.t} />
      </div>
      <ProjectBody {...d} className="mt-6" />
    </ProjectModal>
  );
}
