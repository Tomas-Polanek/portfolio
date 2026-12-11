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
  base = "",
  page,
}: {
  items: NavItem[];
  label: string;
  themeLabel: string;
  menuLabels: { open: string; close: string };
  cta: string;
  language: { target: Locale; label: string; short: string; path?: string };
  endId: string;
  /** Prefix for the section anchors: "" on the home page, "/cs" or "/en" on a subpage. */
  base?: string;
  /** On a subpage: the nav item it belongs to, shown as the current page. */
  page?: string;
}) {
  const spied = useScrollspy(items, endId);
  const active = page ?? spied;
  const ariaCurrent = page ? "page" : "location";
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);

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
        <a href={`${base}#top`} className="v2-navBrand">
          {/* Site icon (src/app/icon.svg) inverted: white tile, amber TP. */}
          <svg className="v2-navLogo" viewBox="0 0 1024 1024" aria-hidden="true">
            <defs>
              <linearGradient id="v2-navLogoGrad" x1="0" y1="812" x2="0" y2="212" gradientUnits="userSpaceOnUse">
                <stop stopColor="#b45309" />
                <stop offset="1" stopColor="#d97706" />
              </linearGradient>
            </defs>
            <rect width="1024" height="1024" fill="#fff" />
            <path
              d="M128 0V1024M256 0V1024M384 0V1024M512 0V1024M640 0V1024M768 0V1024M896 0V1024M0 128H1024M0 256H1024M0 384H1024M0 512H1024M0 640H1024M0 768H1024M0 896H1024"
              stroke="#b45309"
              strokeOpacity="0.08"
              strokeWidth="6"
            />
            <path
              d="M202 212H482M482 212V572M482 212H642C741.4 212 822 292.6 822 392C822 491.4 741.4 572 642 572H482M482 572V812"
              fill="none"
              stroke="url(#v2-navLogoGrad)"
              strokeWidth="104"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="v2-navName">{site.name}</span>
        </a>

        <nav aria-label={label} className="v2-navLinks">
          {items.map((item) => (
            <a
              key={item.id}
              href={page === item.id ? "#top" : `${base}#${item.id}`}
              className="v2-navLink"
              aria-current={active === item.id ? ariaCurrent : undefined}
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
          <a href={`${base}#contact`} className="v2-btn v2-btnSolid v2-btnSm v2-navCta">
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
              href={page === item.id ? "#top" : `${base}#${item.id}`}
              className="v2-navMenuLink"
              aria-current={active === item.id ? ariaCurrent : undefined}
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
