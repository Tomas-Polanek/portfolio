import Image from "next/image";
import { ExternalIcon, GitHubIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";

/** Past and current versions of this site, newest first: screenshot, date, what changed, stack, links. */
export function History({ t }: { t: Dictionary["history"] }) {
  const versions = [...t.versions].reverse();
  return (
    <section aria-label={t.title} className="v2-container mt-16">
      <ol className="grid gap-6">
        {versions.map((v, i) => (
          <li key={v.id} className="v2-card v2-histCard">
            <div className="v2-shot">
              <Image
                src={v.image}
                alt={`${t.shot} ${v.label}`}
                fill
                sizes="(min-width: 768px) 55vw, 92vw"
                className="object-cover object-top"
              />
            </div>
            <article className="flex flex-col p-6 sm:p-8">
              <p className="v2-label">
                {v.label} · {v.date}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{v.title}</h2>
              <p className="v2-muted mt-3 text-[0.95rem] leading-relaxed">{v.text}</p>
              <div className="mt-4">
                <p className="v2-label">{t.learnedLabel}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed">{v.learned}</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {v.stack.map((tag) => (
                  <li key={tag} className="v2-tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {i === 0 ? (
                  <span className="v2-pill">{t.current}</span>
                ) : (
                  v.live && (
                    <a href={v.live} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btnSm v2-btnSolid">
                      {t.live} <ExternalIcon width={13} height={13} />
                    </a>
                  )
                )}
                <a
                  href={`https://github.com/${site.githubUser}/${v.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-btn v2-btnSm"
                >
                  <GitHubIcon width={14} height={14} /> {t.code}
                </a>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
