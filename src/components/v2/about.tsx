import { LogoLoop } from "@/components/logo-loop";
import type { Dictionary } from "@/content/cs";
import { SectionTitle } from "./section-title";

/** Words fade in one by one on their own scroll timeline (.bn-reveal in tiles.css). */
function revealWords(text: string) {
  return text
    .split(/(\s+)/)
    .map((w, i) => (/\s/.test(w) || !w ? w : <span key={i} className="bn-reveal">{w}</span>));
}

function emphasize(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-medium text-[color:var(--fg)]">
        {revealWords(part)}
      </strong>
    ) : (
      revealWords(part)
    ),
  );
}

export function About({ t }: { t: Dictionary }) {
  const [lead, ...rest] = t.about.paragraphs;
  return (
    <section id="about" aria-labelledby="about-title" className="v2-section">
      <SectionTitle index="01" label={t.nav.about} title={t.about.title} id="about-title" />
      <p className="v2-bigText">{emphasize(lead)}</p>
      <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-3 md:gap-10">
        {rest.map((p) => (
          <p key={p} className="v2-muted leading-relaxed">
            {emphasize(p)}
          </p>
        ))}
      </div>

      <div className="v2-card mt-14 p-6 sm:mt-20 sm:p-9">
        <h3 className="v2-label">{t.about.skillsTitle}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {t.about.skills.map((skill) => (
            <li key={skill} className="v2-pill">
              {skill}
            </li>
          ))}
        </ul>
        <LogoLoop />
      </div>
    </section>
  );
}
