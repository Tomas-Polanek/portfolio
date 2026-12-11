import type { CSSProperties } from "react";
import { CountUp } from "@/components/count-up";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import { countTexts } from "@/lib/count-texts";
import { HeroWaves } from "./hero-waves";

/** Full-height intro over the Waves background: name, role in the serif, short line, CTAs, numbers. */
export function Hero({
  t,
  city,
  projectCount,
  stars,
}: {
  t: Dictionary;
  city: string;
  projectCount: number;
  stars: number;
}) {
  const [first, ...rest] = site.name.split(" ");
  const stats = [
    { value: countTexts(projectCount, t.overview.projectsCount), label: "GitHub" },
    { value: countTexts(t.homelab.services.length, t.overview.servicesCount), label: t.nav.homelab },
    ...(stars > 0 ? [{ value: countTexts(stars), label: t.projects.stars }] : []),
  ];

  return (
    <section id="intro" className="v2-hero" aria-labelledby="hero-title">
      <HeroWaves />
      <div className="v2-heroInner">
        <p className="v2-label v2-rise" style={{ "--d": "0.05s" } as CSSProperties}>
          <span className="v2-pulse" aria-hidden="true" /> {t.overview.basedIn} {city} · 50.08° N 14.44° E
        </p>
        <h1 id="hero-title" className="v2-h1 mt-6">
          <span className="v2-rise block" style={{ "--d": "0.15s" } as CSSProperties}>
            {first}
          </span>
          <span className="v2-rise block" style={{ "--d": "0.25s" } as CSSProperties}>
            {rest.join(" ")}
          </span>
        </h1>
        <p className="v2-role v2-rise mt-4" style={{ "--d": "0.4s" } as CSSProperties}>
          <em className="v2-serif">{t.hero.role}</em>
        </p>
        {t.hero.lines.map((line) => (
          <p
            key={line}
            className="v2-lead v2-rise mt-5 max-w-xl"
            style={{ "--d": "0.5s" } as CSSProperties}
          >
            {line}
          </p>
        ))}
        <div className="v2-rise mt-9 flex flex-wrap gap-3" style={{ "--d": "0.6s" } as CSSProperties}>
          <a href="#projects" className="v2-btn v2-btnSolid">
            {t.nav.projects} <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact" className="v2-btn">
            {t.contact.email.cta} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <dl className="v2-stats v2-rise" style={{ "--d": "0.7s" } as CSSProperties}>
          {stats.map((stat, i) => (
            <div key={i}>
              <dt className="v2-label">{stat.label}</dt>
              <dd className="mt-1 text-lg font-medium tracking-tight">
                <CountUp texts={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <a href="#about" className="v2-scrollHint" aria-label={t.nav.about}>
        <span aria-hidden="true" />
      </a>
    </section>
  );
}
