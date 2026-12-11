import { CheckIcon, HomelabGlyph } from "@/components/icons";
import { PiModel } from "@/components/pi-model/pi-model";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import type { Locale } from "@/lib/locales";
import { SectionTitle } from "./section-title";

export function Homelab({
  t,
  nav,
  explodeLabel,
  locale,
}: {
  t: Dictionary["homelab"];
  nav: string;
  explodeLabel: string;
  locale: Locale;
}) {
  return (
    <section id="homelab" aria-labelledby="homelab-title" className="v2-section">
      <SectionTitle index="03" label={nav} title={t.title} id="homelab-title" />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="v2-card flex flex-col p-6 sm:p-8">
          <p className="v2-muted leading-relaxed">{t.intro}</p>
          <div className="my-auto py-2">
            <PiModel label={explodeLabel} />
          </div>
          <p className="v2-faint font-mono text-xs" aria-hidden="true">
            {site.homelabPrompt}$ neofetch --short
          </p>
        </div>

        <div className="v2-card p-6 sm:p-8">
          <h3 className="v2-label">{t.specsTitle}</h3>
          <dl className="mt-4">
            {t.specs.map((spec) => (
              <div key={spec.label} className="v2-row">
                <dt className="v2-faint flex items-center gap-2.5 text-sm">
                  <HomelabGlyph name={spec.icon} width={16} height={16} aria-hidden="true" />
                  {spec.label}
                </dt>
                <dd className="text-[0.95rem] leading-snug sm:text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="v2-label mt-9">{t.learnedTitle}</h3>
          <ul className="mt-4 space-y-2.5">
            {t.learned.map((item) => (
              <li key={item} className="flex gap-3 text-[0.95rem]">
                <CheckIcon width={18} height={18} className="v2-faint mt-0.5 shrink-0" aria-hidden="true" />
                <span className="v2-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="v2-label mt-12">{t.servicesTitle}</h3>
      <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--v2-radius)] border border-[var(--line-strong)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        {t.services.map((svc) => (
          <li key={svc.name} className="v2-service">
            <HomelabGlyph name={svc.icon} width={20} height={20} aria-hidden="true" />
            <p className="mt-4 font-medium tracking-tight">{svc.name}</p>
            <p className="v2-muted mt-1 text-sm leading-relaxed">{svc.description}</p>
          </li>
        ))}
      </ul>
      <a href={`/${locale}/homelab`} className="v2-btn mx-auto mt-10 flex w-fit">
        {t.more} <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

/** Homelab page: numbers, how the setup is layered, then every running container by compose project. */
export function HomelabDeep({ t }: { t: Dictionary["homelab"]["page"] }) {
  return (
    <div className="v2-container">
      <ul className="v2-stats">
        {t.stats.map((stat) => (
          <li key={stat.label}>
            <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
            <p className="v2-faint mt-1 text-sm">{stat.label}</p>
          </li>
        ))}
      </ul>

      <section aria-labelledby="layers-title" className="v2-section">
        <h2 id="layers-title" className="v2-label">
          {t.layersTitle}
        </h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.layers.map((layer, i) => (
            <li key={layer.title} className="v2-card flex flex-col p-6 sm:p-7">
              <p className="v2-faint font-mono text-xs">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{layer.title}</h3>
              <p className="v2-muted mt-3 text-[0.95rem] leading-relaxed">{layer.text}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {layer.tags.map((tag) => (
                  <li key={tag} className="v2-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="containers-title" className="v2-section">
        <h2 id="containers-title" className="v2-label">
          {t.containersTitle}
        </h2>
        <p className="v2-faint mt-2 text-sm">{t.containersNote}</p>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
          {t.containers.map((group) => (
            <section key={group.project} className="v2-card p-6 sm:p-7" aria-label={group.project}>
              <p className="v2-faint font-mono text-xs">{group.project}/compose</p>
              <ul className="mt-2">
                {group.items.map((c) => (
                  <li key={c.name} className="v2-row items-start">
                    <div>
                      <p className="font-mono text-sm font-medium">{c.name}</p>
                      <p className="v2-faint mt-0.5 font-mono text-[0.72rem]">{c.image || t.own}</p>
                    </div>
                    <p className="v2-muted text-sm leading-snug sm:ml-auto sm:max-w-[55%] sm:text-right">{c.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}