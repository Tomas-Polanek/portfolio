import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import type { Dictionary } from "@/content/cs";
import { skillLinks } from "@/content/skill-links";
import { techLogos } from "@/content/tech-logos";
import type { Locale } from "@/lib/locales";
import { projectSlug } from "@/lib/projects";

const star = "M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z";

/** Skills as an endless React Bits Logo Loop with names under the logos; each links to where it was used. */
export function SkillsLoop({ title, t, locale }: { title: string; t: Dictionary; locale: Locale }) {
  const target = (name: string) => {
    const link = skillLinks[name];
    if (!link) return {};
    if ("url" in link) return { href: link.url, ariaLabel: `${name} – GitHub` };
    if ("page" in link) {
      const label = link.page === "homelab" ? t.homelab.title : t.history.title;
      return { href: `/${locale}/${link.page}`, ariaLabel: `${name} – ${label}` };
    }
    return {
      href: `/${locale}/projects/${projectSlug({ repo: link.project })}`,
      ariaLabel: `${name} – ${t.projects.items[link.project].title}`,
    };
  };
  // Brand colour on hover; Express and GitHub have none and stay in the text colour.
  const logos: LogoItem[] = [
    ...techLogos.map((logo) => ({ path: logo.path, title: logo.name, hoverColor: logo.color ?? undefined })),
    { path: star, title: "LLM API & RAG", hoverColor: undefined },
  ].map(({ path, title, hoverColor }) => ({
    node: (
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
        <path d={path} />
      </svg>
    ),
    title,
    hoverColor,
    ...target(title),
  }));

  return (
    <>
      <h3 className="v2-label">{title}</h3>
      <LogoLoop
        logos={logos}
        speed={60}
        logoHeight={46}
        gap={64}
        fadeOutWidth={0.05}
        hoverSpeed={0}
        scaleOnHover
        labels="below"
        ariaLabel={title}
        className="v2-skillsLoop mt-6"
      />
    </>
  );
}
