import type { CSSProperties, ReactNode } from "react";
import { BlurTitle } from "@/components/ui/blur-title";

/** Top of a subpage: back link, big title that blurs in (last word in mono), lead line, extra content. */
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
  return (
    <header className="v2-pageHero v2-container">
      <a href={back.href} className="v2-label v2-rise hover:text-[var(--fg)]">
        <span aria-hidden="true">←</span> {back.label}
      </a>
      <BlurTitle as="h1" text={title} className="v2-pageTitle mt-6" />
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
