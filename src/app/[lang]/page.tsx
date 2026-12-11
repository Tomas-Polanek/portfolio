import { CtaCard } from "@/components/v2/cta-card";
import { About } from "@/components/v2/about";
import { Contact } from "@/components/v2/contact";
import { Education } from "@/components/v2/education";
import { Hero } from "@/components/v2/hero";
import { Homelab } from "@/components/v2/homelab";
import { Projects } from "@/components/v2/projects";
import { Shell } from "@/components/v2/shell";
import { getRepoInfo } from "@/lib/github";
import { getDictionary, getLocale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

/** One-scroll CV; projects and the homelab link to their own pages for the details. */
export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const projects = await getProjects(locale, t.projects);
  const infos = await Promise.all(projects.map((p) => (p.private ? null : getRepoInfo(p.repo, p.owner))));

  return (
    <Shell t={t} locale={locale}>
      <Hero t={t} projectCount={projects.length} />
      <div className="v2-container">
        <About t={t} locale={locale} />
        <Projects t={t.projects} locale={locale} projects={projects} infos={infos} />
        <CtaCard href={`/${locale}/history`} label={t.history.title} title={t.history.cta} className="mt-6" />
        <Homelab t={t.homelab} explodeLabel={t.overview.explodeBuild} locale={locale} />
        <Education t={t.education} />
        <Contact t={t.contact} locale={locale} />
      </div>
    </Shell>
  );
}
