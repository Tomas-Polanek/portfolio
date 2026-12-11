import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ExternalIcon, ForkIcon, GitHubIcon, LockIcon, ProjectGlyph } from "@/components/icons";
import type { Dictionary } from "@/content/cs";
import { formatMonthYear } from "@/lib/dates";
import { getRepoInfo, type RepoInfo } from "@/lib/github";
import { getDictionary, getLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import { getProjects, type Project, projectSlug } from "@/lib/projects";

/** Everything the project page and the project popup need, looked up by slug. */
export async function loadProject(slug: string) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const all = await getProjects(locale, t.projects);
  const index = all.findIndex((p) => projectSlug(p) === slug.toLowerCase());
  if (index === -1) notFound();
  const project = all[index];
  const info = project.private ? null : await getRepoInfo(project.repo, project.owner);
  return { t, locale, all, index, project, info, slug: projectSlug(project) };
}

type Detail = Awaited<ReturnType<typeof loadProject>>;

/** Code / live buttons, or the private badge. */
export function ProjectLinks({ project, info, t }: { project: Project; info: RepoInfo | null; t: Dictionary }) {
  const p = t.projects;
  const codeUrl = info?.url ?? `https://github.com/${project.owner}/${project.repo}`;
  return (
    <div className="flex flex-wrap gap-2">
      {project.private ? (
        <span className="v2-pill inline-flex items-center gap-1.5">
          <LockIcon width={14} height={14} /> {p.privateRepo}
        </span>
      ) : (
        <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btnSolid">
          <GitHubIcon width={16} height={16} /> {p.code}
        </a>
      )}
      {info?.homepage && (
        <a href={info.homepage} target="_blank" rel="noopener noreferrer" className="v2-btn">
          {p.live} <ExternalIcon width={14} height={14} />
        </a>
      )}
    </div>
  );
}

/** Screenshot, why / how / role, stack, repository facts and the next project. */
export function ProjectBody({
  t,
  locale,
  all,
  index,
  project,
  info,
  className = "v2-container",
}: Pick<Detail, "t" | "locale" | "all" | "index" | "project" | "info"> & { className?: string; locale: Locale }) {
  const landing = project.landing;
  const next = all[(index + 1) % all.length];
  const p = t.projects;
  return (
    <div className={className}>
      {/* A private project without a screenshot skips the empty glyph frame. */}
      {(project.image || !project.private) && (
        <div className="v2-card v2-detailShot v2-rise" style={{ "--d": "0.4s" } as CSSProperties}>
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} – ${p.screenshot}`}
              fill
              priority
              sizes="(min-width: 1200px) 72rem, 94vw"
              className="object-cover object-top"
            />
          ) : (
            <span className="v2-shotGlyph" aria-hidden="true">
              <ProjectGlyph name={project.icon} width={72} height={72} />
            </span>
          )}
        </div>
      )}
      {project.gallery && (
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {project.gallery.map((src, i) => (
            <li key={src}>
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-card relative block aspect-[1440/1000] overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`${project.title} – ${p.screenshot} ${i + 2}`}
                  fill
                  sizes="(min-width: 768px) 36rem, 94vw"
                  className="object-cover object-top"
                />
              </a>
            </li>
          ))}
        </ul>
      )}
      {project.private && project.image && <p className="v2-faint mt-2 text-xs">{p.demoData}</p>}

      {landing && (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className="v2-card p-6 sm:p-8" aria-labelledby="why-title">
            <h2 id="why-title" className="v2-label">
              {p.why}
            </h2>
            <p className="v2-muted mt-4 leading-relaxed">{landing.why}</p>
            <h2 className="v2-label mt-8">{p.role}</h2>
            <p className="v2-muted mt-4 leading-relaxed">{landing.role}</p>
          </section>
          <section className="v2-card p-6 sm:p-8" aria-labelledby="how-title">
            <h2 id="how-title" className="v2-label">
              {p.how}
            </h2>
            <ul className="v2-muted mt-4 list-disc space-y-2 pl-5 leading-relaxed">
              {landing.how.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <div className="mt-5 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <section className="v2-card p-6 sm:p-8" aria-labelledby="stack-title">
          <h2 id="stack-title" className="v2-label">
            {p.stack}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="v2-pill">
                {tag}
              </li>
            ))}
          </ul>
          {(project.team || project.inProgress) && (
            <p className="v2-muted mt-6 flex flex-wrap gap-2 text-sm">
              {project.inProgress && <span className="v2-pill">{p.wip}</span>}
              {project.team && <span className="v2-pill">{p.teamProject}</span>}
            </p>
          )}
        </section>

        <section className="v2-card p-6 sm:p-8" aria-labelledby="repo-title">
          <h2 id="repo-title" className="v2-label">
            {p.repository}
          </h2>
          {project.private ? (
            <p className="v2-muted mt-4 flex gap-2 text-sm leading-relaxed">
              <LockIcon width={16} height={16} className="mt-0.5 shrink-0" /> {landing?.privateNote ?? p.privateRepo}
            </p>
          ) : (
            <dl className="mt-3">
              <div className="v2-row">
                <dt className="v2-faint text-sm">GitHub</dt>
                <dd className="font-mono text-sm sm:text-right">
                  {project.owner}/{project.repo}
                </dd>
              </div>
              {info?.language && (
                <div className="v2-row">
                  <dt className="v2-faint text-sm">{p.language}</dt>
                  <dd className="text-sm sm:text-right">{info.language}</dd>
                </div>
              )}
              {info && (
                <div className="v2-row">
                  <dt className="v2-faint text-sm">{p.updated}</dt>
                  <dd className="text-sm sm:text-right">{formatMonthYear(locale, info.pushedAt)}</dd>
                </div>
              )}
              {info?.forkOf && (
                <div className="v2-row">
                  <dt className="v2-faint inline-flex items-center gap-1.5 text-sm">
                    <ForkIcon width={14} height={14} /> {p.forkOf}
                  </dt>
                  <dd className="font-mono text-sm sm:text-right">{info.forkOf}</dd>
                </div>
              )}
            </dl>
          )}
        </section>
      </div>

      {next !== project && (
        <Link href={`/${locale}/projects/${projectSlug(next)}`} className="v2-card v2-nextProject mt-5">
          <span className="v2-label">{p.next}</span>
          <span className="v2-nextTitle">
            {next.title} <span aria-hidden="true">→</span>
          </span>
        </Link>
      )}
    </div>
  );
}
