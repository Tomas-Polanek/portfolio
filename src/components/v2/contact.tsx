import { ContactForm } from "@/components/contact-form";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";
import type { Locale } from "@/lib/locales";
import { CopyEmail } from "./copy-email";
import { SectionTitle } from "./section-title";

export function Contact({ t, nav, locale }: { t: Dictionary["contact"]; nav: string; locale: Locale }) {
  const socials = [
    { href: site.links.linkedin, ...t.linkedin, Icon: LinkedInIcon },
    { href: site.links.github, ...t.github, Icon: GitHubIcon },
    { href: site.links.instagram, ...t.instagram, Icon: InstagramIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="v2-section">
      <SectionTitle index="05" label={nav} title={t.title} id="contact-title" />
      <div className="v2-card v2-contact grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="v2-label">{t.email.eyebrow}</p>
          <CopyEmail email={site.email} copiedLabel={locale === "cs" ? "Zkopírováno ✓" : "Copied ✓"} />
          <a href={`mailto:${site.email}`} className="v2-btn v2-btnSolid mt-6">
            {t.email.cta} <span aria-hidden="true">↗</span>
          </a>

          <p className="v2-label mt-12">{t.checklist.title}</p>
          <ol className="mt-4">
            {t.checklist.items.map((item, i) => (
              <li key={item} className="v2-row justify-start! gap-4">
                <span className="v2-faint font-mono text-xs leading-6">{String(i + 1).padStart(2, "0")}</span>
                <span className="v2-muted">{item}</span>
              </li>
            ))}
          </ol>
          <p className="v2-faint mt-3 text-sm">{t.checklist.reply}</p>

          <ul className="mt-10 flex flex-wrap gap-2">
            {socials.map(({ href, title, Icon }) => (
              <li key={title}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btnSm">
                  <Icon width={15} height={15} /> {title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="v2-label">{t.formTitle}</h3>
          <ContactForm t={t.form} locale={locale} />
        </div>
      </div>
    </section>
  );
}
