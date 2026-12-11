import { About } from "@/components/v2/about";
import { Contact } from "@/components/v2/contact";
import { Education } from "@/components/v2/education";
import { Footer } from "@/components/v2/footer";
import { Hero } from "@/components/v2/hero";
import { Homelab } from "@/components/v2/homelab";
import { Nav } from "@/components/v2/nav";
import { Projects } from "@/components/v2/projects";
import { getRepoInfo } from "@/lib/github";
import { getDictionary, getLocale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

const END_ID = "page-end";

/** Experimental redesign: pill nav, Waves hero, one column of sections, framed viewport. */
export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const projects = await getProjects(locale, t.projects);
  const infos = await Promise.all(projects.map((p) => getRepoInfo(p.repo, p.owner)));
  const stars = infos.reduce((sum, info) => sum + (info?.stars ?? 0), 0);
  const [, city] = t.education.items[0].place.split(",").map((part) => part.trim());
  const nav = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "homelab", label: t.nav.homelab },
    { id: "education", label: t.nav.education },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <div className="bn-root v2-root" id="top">
      <div className="v2-frame" aria-hidden="true" />
      <Nav
        items={nav}
        label={t.nav.sections}
        themeLabel={t.theme.toggle}
        language={{ target: locale === "cs" ? "en" : "cs", label: t.language.switchLabel, short: t.language.switchShort }}
        endId={END_ID}
      />
      <main>
        <Hero t={t} city={city} projectCount={projects.length} stars={stars} />
        <div className="v2-container">
          <About t={t} />
          <Projects t={t.projects} nav={t.nav.projects} locale={locale} projects={projects} infos={infos} />
          <Homelab t={t.homelab} nav={t.nav.homelab} explodeLabel={t.overview.explodeBuild} />
          <Education t={t.education} nav={t.nav.education} />
          <Contact t={t.contact} nav={t.nav.contact} locale={locale} />
        </div>
      </main>
      <div className="v2-container">
        <Footer t={t.footer} id={END_ID} />
      </div>
    </div>
  );
}
