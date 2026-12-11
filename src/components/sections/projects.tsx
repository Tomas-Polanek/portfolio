import Image from "next/image";
import Link from "next/link";
import { ExternalIcon, ForkIcon, GitHubIcon, LockIcon, ProjectGlyph } from "@/components/ui/icons";
import { ScreenshotDialog } from "@/components/project/screenshot-dialog";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import { formatMonthYear } from "@/lib/dates";
import type { RepoInfo } from "@/lib/github";
import type { Locale } from "@/lib/locales";
import { type Project, projectSlug } from "@/lib/projects";
import { SectionTitle } from "@/components/ui/section-title";

/** Project grid: screenshot (or glyph) on top, text below, links and repo stats at the bottom. */
export function Projects({
  t,
  locale,
  projects,
  infos,
}: {
  t: Dictionary["projects"];
  locale: Locale;
  projects: Project[];
  infos: (RepoInfo | null)[];
}) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="v2-section">
      <SectionTitle title={t.title} id="projects-title" />
      <p className="v2-muted -mt-6 mb-10 max-w-xl sm:-mt-8">{t.subtitle}</p>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => {
          const info = infos[i];
          const codeUrl = info?.url ?? `https://github.com/${project.owner}/${project.repo}`;
          return (
            <li key={`${project.owner}/${project.repo}`} className="v2-card v2-project">
              <div className="v2-shot">
                {project.image ? (
                  <Image
                    quality={90}
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 45vw, 92vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <span className="v2-shotGlyph" aria-hidden="true">
                    <ProjectGlyph name={project.icon} width={44} height={44} />
                  </span>
                )}
                <span className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {project.inProgress && <span className="v2-pill v2-pillGlass">{t.wip}</span>}
                  {project.private && (
                    <span className="v2-pill v2-pillGlass inline-flex items-center gap-1.5">
                      <LockIcon width={12} height={12} /> {t.privateRepo}
                    </span>
                  )}
                  {info?.language && <span className="v2-pill v2-pillGlass font-mono">{info.language}</span>}
                </span>
              </div>
              <article className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight">
                  <Link href={`/${locale}/projects/${projectSlug(project)}`} className="v2-projectLink">
                    {project.title}
                  </Link>
                </h3>
                {project.team && <p className="v2-faint mt-1 text-xs">{t.teamProject}</p>}
                {info?.forkOf && (
                  <p className="v2-faint mt-1 inline-flex items-center gap-1.5 text-xs">
                    <ForkIcon width={14} height={14} /> {t.forkOf} {info.forkOf}
                  </p>
                )}
                <p className="v2-muted mt-3 text-[0.95rem] leading-relaxed">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag} className="v2-tag">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
                  <div className="relative z-10 flex flex-wrap gap-2">
                    <Link href={`/${locale}/projects/${projectSlug(project)}`} className="v2-btn v2-btnSm v2-btnSolid">
                      {t.detail} <span aria-hidden="true">→</span>
                    </Link>
                    {!project.private && (
                      <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btnSm">
                        <GitHubIcon width={14} height={14} /> {t.code}
                      </a>
                    )}
                    {info?.homepage && (
                      <a
                        href={info.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="v2-btn v2-btnSm"
                      >
                        {t.live} <ExternalIcon width={13} height={13} />
                      </a>
                    )}
                    {project.image && (
                      <ScreenshotDialog
                        image={project.image}
                        alt={`${project.title} – ${t.screenshot}`}
                        title={project.title}
                        description={project.description}
                        label={t.preview}
                        closeLabel={t.closeShot}
                        className="v2-btn v2-btnSm cursor-pointer"
                      />
                    )}
                  </div>
                  {info && (
                    <p className="v2-faint ml-auto flex items-center gap-3 font-mono text-[0.72rem]">
                      <span>
                        {t.updated} {formatMonthYear(locale, info.pushedAt)}
                      </span>
                    </p>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <a
        href={site.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="v2-btn mx-auto mt-10 flex w-fit"
      >
        <GitHubIcon width={16} height={16} /> {t.allOnGithub}
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
