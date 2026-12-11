import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ExternalIcon, ForkIcon, GitHubIcon, LockIcon, ProjectGlyph } from "@/components/icons";
import { PageHero } from "@/components/v2/page-hero";
import { Shell } from "@/components/v2/shell";
import { projects as listed } from "@/content/projects";
import { site } from "@/content/site";
import { formatMonthYear } from "@/lib/dates";
import { getRepoInfo } from "@/lib/github";
import { getDictionary, getLocale } from "@/lib/i18n";
import { locales } from "@/lib/locales";
import { getProjects, projectSlug } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Curated projects are prerendered; tagged repositories render on first visit.
export function generateStaticParams() {
  return listed.map((p) => ({ slug: projectSlug(p) }));
}

async function load(params: Props["params"]) {
  const [{ slug }, t, locale] = await Promise.all([params, getDictionary(), getLocale()]);
  const all = await getProjects(locale, t.projects);
  const index = all.findIndex((p) => projectSlug(p) === slug.toLowerCase());
  if (index === -1) notFound();
  return { t, locale, all, index, project: all[index], slug: projectSlug(all[index]) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project, slug } = await load(params);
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

/** One project: hero with links, large screenshot, then stack and repository facts. */
export default async function ProjectPage({ params }: Props) {
  const { t, locale, all, index, project, slug } = await load(params);
  const info = project.private ? null : await getRepoInfo(project.repo, project.owner);
  const landing = project.landing;
  const codeUrl = info?.url ?? `https://github.com/${project.owner}/${project.repo}`;
  const next = all[(index + 1) % all.length];
  const p = t.projects;

  return (
    <Shell t={t} locale={locale} path={`/projects/${slug}`} page="projects">
      <PageHero back={{ href: `/${locale}#projects`, label: p.allProjects }} title={project.title} lead={project.description}>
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
      </PageHero>

      <div className="v2-container">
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
          <a href={`/${locale}/projects/${projectSlug(next)}`} className="v2-card v2-nextProject mt-5">
            <span className="v2-label">{p.next}</span>
            <span className="v2-nextTitle">
              {next.title} <span aria-hidden="true">→</span>
            </span>
          </a>
        )}
      </div>
    </Shell>
  );
}
