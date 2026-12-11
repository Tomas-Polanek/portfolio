import { ContactForm } from "@/components/contact-form";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import type { Locale } from "@/lib/locales";
import { CopyEmail } from "./copy-email";

/** Words that brighten as they scroll in (.bn-reveal in tiles.css). */
const reveal = (text: string) =>
  text.split(/(\s+)/).map((w, i) => (/\s/.test(w) || !w ? w : <span key={i} className="bn-reveal">{w}</span>));

/** Two columns: a pitch with who and where on the left, a large heading and a bare-line form on the right. */
export function Contact({ t, nav, locale }: { t: Dictionary["contact"]; nav: string; locale: Locale }) {
  const initials = site.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  const socials = [
    { href: site.links.linkedin, title: t.linkedin.title },
    { href: site.links.github, title: t.github.title },
    { href: site.links.instagram, title: t.instagram.title },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="v2-section">
      <p className="v2-label mb-10 sm:mb-14">
        <span>05</span> {nav}
      </p>
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col">
          <p className="v2-pitch">{reveal(t.pitch)}</p>

          <div className="mt-12 flex items-center gap-4">
            <span className="v2-avatar" aria-hidden="true">
              {initials}
            </span>
            <div className="leading-snug">
              <p className="font-medium">{site.name}</p>
              <p className="v2-muted text-sm">{t.subtitle}</p>
            </div>
          </div>
          <CopyEmail email={site.email} copiedLabel={locale === "cs" ? "Zkopírováno ✓" : "Copied ✓"} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {socials.map(({ href, title }) => (
              <li key={title}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="v2-link">
                  {title}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-12">
            <p className="v2-label">{t.checklist.title}</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {t.checklist.items.map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span className="v2-faint font-mono text-xs leading-5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="v2-muted">{item}</span>
                </li>
              ))}
            </ol>
            <p className="v2-faint mt-3 text-sm">{t.checklist.reply}</p>
          </div>
        </div>

        <div>
          <h2 id="contact-title" className="v2-contactTitle">
            {t.title}
          </h2>
          <div className="v2-form">
            <ContactForm t={t.form} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
