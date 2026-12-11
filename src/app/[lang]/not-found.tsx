import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { HomelabGlyph, ProjectGlyph } from "@/components/ui/icons";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: `404 | ${t.notFound.title}` };
}

/** Scattered cards around the message: position (% of the stage), size, tilt, look and icon. */
const CARDS = [
  { x: 6, y: 58, size: 9, r: -14, tone: "light", icon: <ProjectGlyph name="map" /> },
  { x: 22, y: 76, size: 7, r: 10, tone: "brand", icon: <HomelabGlyph name="terminal" /> },
  { x: 38, y: 90, size: 8, r: -6, tone: "dark", icon: <ProjectGlyph name="code" /> },
  { x: 58, y: 80, size: 9.5, r: 18, tone: "light", icon: <HomelabGlyph name="docker" /> },
  { x: 76, y: 60, size: 7.5, r: -20, tone: "dark", icon: <ProjectGlyph name="game" /> },
  { x: 88, y: 78, size: 8, r: 8, tone: "brand", icon: <HomelabGlyph name="pi" /> },
  { x: 14, y: 14, size: 6, r: 22, tone: "dark", icon: <ProjectGlyph name="qr" /> },
  { x: 84, y: 12, size: 6.5, r: -12, tone: "light", icon: <HomelabGlyph name="dns" /> },
] as const;

/** 404 after React Bits Pro "404 5", rebuilt: a bold message with cards scattered across the page. */
export default async function NotFound() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <div className="bn-root v2-root">
      <main className="v2-404">
        <div className="v2-404Cards" aria-hidden="true">
          {CARDS.map((card, i) => (
            <span
              key={i}
              className="v2-404Card"
              data-tone={card.tone}
              style={
                {
                  "--x": `${card.x}%`,
                  "--y": `${card.y}%`,
                  "--s": `${card.size}rem`,
                  "--r": `${card.r}deg`,
                  "--i": i,
                } as CSSProperties
              }
            >
              {card.icon}
            </span>
          ))}
        </div>
        <div className="relative z-10 px-6 text-center">
          <p className="v2-label">
            <span>404</span> {t.notFound.title}
          </p>
          <h1 className="v2-404Title mt-6">{t.notFound.heading}</h1>
          <p className="v2-muted mx-auto mt-4 max-w-[45ch]">{t.notFound.text}</p>
          <a href={`/${locale}`} className="v2-btn v2-btnSolid mt-9">
            {t.notFound.back}
          </a>
        </div>
      </main>
    </div>
  );
}
