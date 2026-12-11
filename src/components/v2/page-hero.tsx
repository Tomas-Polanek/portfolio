import type { CSSProperties, ReactNode } from "react";

/** Top of a subpage: back link, big title (last word in the serif), lead line, extra content. */
export function PageHero({
  back,
  title,
  lead,
  children,
}: {
  back: { href: string; label: string };
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <header className="v2-pageHero v2-container">
      <a href={back.href} className="v2-label v2-rise hover:text-[var(--fg)]">
        <span aria-hidden="true">←</span> {back.label}
      </a>
      <h1 className="v2-pageTitle v2-rise mt-6" style={{ "--d": "0.1s" } as CSSProperties}>
        {words.length > 0 && `${words.join(" ")} `}
        <em className="v2-serif">{last}</em>
      </h1>
      {lead && (
        <p className="v2-lead v2-rise mt-6 max-w-2xl" style={{ "--d": "0.2s" } as CSSProperties}>
          {lead}
        </p>
      )}
      {children && (
        <div className="v2-rise mt-8" style={{ "--d": "0.3s" } as CSSProperties}>
          {children}
        </div>
      )}
    </header>
  );
}
