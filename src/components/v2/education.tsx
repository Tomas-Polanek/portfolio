import { BriefcaseIcon, CapIcon } from "@/components/icons";
import type { Dictionary } from "@/content/cs";
import { SectionTitle } from "./section-title";

type Entry = { period: string; title: string; place: string; status?: string; kind: "school" | "work" };

const startYear = (period: string) => Number(period.match(/\d{4}/)?.[0] ?? 0);

/**
 * Education and work on one timeline (after React Bits Pro "Timeline 1", rebuilt): a centre spine
 * that draws itself as the section scrolls, entries alternating sides, newest first.
 */
export function Education({ t, nav }: { t: Dictionary["education"]; nav: string }) {
  const entries: Entry[] = [
    ...t.items.map((item) => ({ ...item, kind: "school" as const })),
    ...t.experience.map((item) => ({ ...item, kind: "work" as const })),
  ].sort((a, b) => startYear(b.period) - startYear(a.period));

  return (
    <section id="education" aria-labelledby="education-title" className="v2-section">
      <SectionTitle index="04" label={nav} title={t.title} id="education-title" />
      <div className="v2-tl">
        <span className="v2-tlSpine" aria-hidden="true" />
        <ol className="grid gap-10">
        {entries.map((entry) => (
          <li key={entry.title} className="v2-tlItem">
            <span className="v2-tlDot" aria-hidden="true">
              {entry.kind === "work" ? <BriefcaseIcon width={15} height={15} /> : <CapIcon width={15} height={15} />}
            </span>
            <div className="v2-tlCard">
              <p className="v2-faint font-mono text-xs">{entry.period}</p>
              <p className="mt-2 text-lg font-medium tracking-tight">{entry.title}</p>
              <p className="v2-muted text-sm">{entry.place}</p>
              {entry.status && <span className="v2-pill mt-3 inline-flex text-xs">{entry.status}</span>}
            </div>
          </li>
        ))}
        </ol>
      </div>

      <div className="v2-card mx-auto mt-16 max-w-2xl p-6 sm:p-8">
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
    </section>
  );
}
