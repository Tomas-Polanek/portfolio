"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { type NavItem, useScrollspy } from "@/components/panel/use-scrollspy";
import { ThemeButton } from "@/components/theme-button";
import { site } from "@/content/site";
import type { Locale } from "@/lib/locales";

/**
 * Top bar (after React Bits Pro "Navigation 17", rebuilt): full width over the hero, condensed into
 * a centred pill once the page scrolls; the active section is highlighted. Phones get the pill with
 * the current section's name and a menu button.
 */
export function Nav({
  items,
  label,
  themeLabel,
  menuLabels,
  cta,
  language,
  endId,
}: {
  items: NavItem[];
  label: string;
  themeLabel: string;
  menuLabels: { open: string; close: string };
  cta: string;
  language: { target: Locale; label: string; short: string };
  endId: string;
}) {
  const active = useScrollspy(items, endId);
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const initials = site.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  useEffect(() => {
    const update = () => setCondensed(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = items.find((item) => item.id === active);

  return (
    <header className="v2-nav" data-condensed={condensed || open || undefined}>
      <div className="v2-navBar">
        <a href="#top" className="v2-navBrand">
          <span className="v2-navLogo" aria-hidden="true">
            {initials}
          </span>
          <span className="v2-navName">{site.name}</span>
        </a>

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

        <span className="v2-navCurrent" aria-hidden="true">
          {current?.label}
        </span>

        <div className="v2-navEnd">
          <ThemeButton label={themeLabel} className="v2-navIcon" />
          <LanguageSwitch {...language} className="v2-navIcon font-mono text-xs font-semibold" />
          <a href="#contact" className="v2-btn v2-btnSolid v2-btnSm v2-navCta">
            {cta} <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="v2-navIcon v2-navMenuBtn"
            aria-expanded={open}
            aria-controls="v2-menu"
            aria-label={open ? menuLabels.close : menuLabels.open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon width={18} height={18} /> : <MenuIcon width={18} height={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="v2-menu" aria-label={label} className="v2-navMenu">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="v2-navMenuLink"
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
