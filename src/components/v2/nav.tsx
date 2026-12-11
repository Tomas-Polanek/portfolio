"use client";

import { LanguageSwitch } from "@/components/language-switch";
import { type NavItem, useScrollspy } from "@/components/panel/use-scrollspy";
import { ThemeButton } from "@/components/theme-button";
import type { Locale } from "@/lib/locales";

/** Fixed pill nav at the top: section links with the active one highlighted, theme and language. */
export function Nav({
  items,
  label,
  themeLabel,
  language,
  endId,
}: {
  items: NavItem[];
  label: string;
  themeLabel: string;
  language: { target: Locale; label: string; short: string };
  endId: string;
}) {
  const active = useScrollspy(items, endId);

  return (
    <header className="v2-nav">
      <nav aria-label={label} className="v2-navLinks">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="v2-navLink"
            aria-current={active === item.id ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <span className="v2-navSep" aria-hidden="true" />
      <ThemeButton label={themeLabel} className="v2-navIcon" />
      <LanguageSwitch {...language} className="v2-navIcon font-mono text-xs font-semibold" />
    </header>
  );
}
