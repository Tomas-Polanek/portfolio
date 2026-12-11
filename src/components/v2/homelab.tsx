import { CheckIcon, HomelabGlyph } from "@/components/icons";
import { PiModel } from "@/components/pi-model/pi-model";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import { SectionTitle } from "./section-title";

export function Homelab({ t, nav, explodeLabel }: { t: Dictionary["homelab"]; nav: string; explodeLabel: string }) {
  return (
    <section id="homelab" aria-labelledby="homelab-title" className="v2-section">
      <SectionTitle index="03" label={nav} title={t.title} id="homelab-title" />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="v2-card flex flex-col p-6 sm:p-8">
          <p className="v2-muted leading-relaxed">{t.intro}</p>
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
