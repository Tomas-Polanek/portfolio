import type { Dictionary } from "@/content/cs";
import { SectionTitle } from "./section-title";

type Entry = { period: string; title: string; place: string; status?: string };

function Timeline({ title, items }: { title: string; items: readonly Entry[] }) {
  return (
    <div>
      <h3 className="v2-label">{title}</h3>
      <ol className="mt-5">
        {items.map((item) => (
          <li key={item.title} className="v2-timelineItem">
            <p className="v2-faint font-mono text-xs">{item.period}</p>
            <p className="mt-1.5 text-lg font-medium tracking-tight">{item.title}</p>
            <p className="v2-muted text-sm">{item.place}</p>
            {item.status && <span className="v2-pill mt-3 inline-flex text-xs">{item.status}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Education({ t, nav }: { t: Dictionary["education"]; nav: string }) {
  return (
    <section id="education" aria-labelledby="education-title" className="v2-section">
      <SectionTitle index="04" label={nav} title={t.title} id="education-title" />
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        <Timeline title={t.title.split(" ")[0]} items={t.items} />
        <Timeline title={t.experienceTitle} items={t.experience} />
        <div>
          <h3 className="v2-label">{t.learningTitle}</h3>
          <ul className="mt-5 space-y-3">
            {t.learning.map((item, i) => (
              <li key={item} className="flex gap-4">
                <span className="v2-faint font-mono text-xs leading-6">{String(i + 1).padStart(2, "0")}</span>
                <span className="v2-muted leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
