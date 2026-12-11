import { CheckIcon, HomelabGlyph } from "@/components/icons";
import { PiModel } from "@/components/pi-model/pi-model";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import type { Locale } from "@/lib/locales";
import { SectionTitle } from "./section-title";

/** Home page section: intro, the first specs and a link to the homelab page. */
export function HomelabTeaser({ t, nav, locale }: { t: Dictionary["homelab"]; nav: string; locale: Locale }) {
  return (
    <section id="homelab" aria-labelledby="homelab-title" className="v2-section">
      <SectionTitle index="03" label={nav} title={t.title} id="homelab-title" />
      <div className="v2-card grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col">
          <p className="v2-muted leading-relaxed">{t.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {t.services.map((svc) => (
              <li key={svc.name} className="v2-tag">
                {svc.name}
              </li>
            ))}
          </ul>
          <a href={`/${locale}/homelab`} className="v2-btn v2-btnSolid mt-8 self-start lg:mt-auto">
            {t.more} <span aria-hidden="true">→</span>
          </a>
        </div>
        <dl>
          {t.specs.slice(0, 4).map((spec) => (
            <div key={spec.label} className="v2-row">
              <dt className="v2-faint flex items-center gap-2.5 text-sm">
                <HomelabGlyph name={spec.icon} width={16} height={16} aria-hidden="true" />
                {spec.label}
              </dt>
              <dd className="text-[0.95rem] leading-snug sm:text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Homelab page body: 3D model, full specs, what I learned and every service. */
export function HomelabDetail({ t, explodeLabel }: { t: Dictionary["homelab"]; explodeLabel: string }) {
  return (
    <section aria-label={t.title} className="v2-container pt-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="v2-card flex flex-col p-6 sm:p-8">
          <div className="my-auto py-6">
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
      <ul className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        {t.services.map((svc) => (
          <li key={svc.name} className="v2-service">
            <HomelabGlyph name={svc.icon} width={20} height={20} aria-hidden="true" />
            <p className="mt-4 font-medium tracking-tight">{svc.name}</p>
            <p className="v2-muted mt-1 text-sm leading-relaxed">{svc.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
