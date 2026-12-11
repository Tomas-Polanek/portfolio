import type { ReactNode } from "react";
import type { Dictionary } from "@/content/cs";
import type { Locale } from "@/lib/locales";
import { Footer } from "@/components/layout/footer";
import { CursorSplash } from "@/components/ui/cursor-splash";
import { HeroWaves } from "@/components/ui/hero-waves";
import { Nav } from "@/components/layout/nav";
import { Noise } from "@/components/ui/noise";

const END_ID = "page-end";
// Site history: greenish grain like a TV with no signal.
const TV_GREEN = [0.55, 1, 0.6] as const;

/**
 * Frame, nav and footer around every v2 page. The nav always lists the home page's sections; on a
 * subpage (`path` set) they link back to /<locale>#section and `page` marks the one it belongs to.
 */
export function Shell({
  t,
  locale,
  path,
  page,
  children,
}: {
  t: Dictionary;
  locale: Locale;
  /** Subpage path after the locale, e.g. "/homelab". Leave out on the home page. */
  path?: string;
  page?: string;
  children: ReactNode;
}) {
  const nav = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "homelab", label: t.nav.homelab },
    { id: "education", label: t.nav.education },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <div className="bn-root v2-root" id="top">
      <div className="v2-frame" aria-hidden="true" />
      {!path && <HeroWaves />}
      {!path && <CursorSplash />}
      {path && (path === "/history" ? <Noise alpha={26} tint={TV_GREEN} /> : <Noise />)}
      <Nav
        items={nav}
        label={t.nav.sections}
        menuLabels={{ open: t.nav.openMenu, close: t.nav.closeMenu }}
        cta={t.contact.email.cta}
        language={{
          target: locale === "cs" ? "en" : "cs",
          label: t.language.switchLabel,
          short: t.language.switchShort,
          path,
        }}
        endId={END_ID}
        base={path ? `/${locale}` : ""}
        page={page}
      />
      <main>{children}</main>
      <div className="v2-container">
        <Footer t={t.footer} history={{ href: `/${locale}/history`, label: t.history.link }} id={END_ID} />
      </div>
    </div>
  );
}
