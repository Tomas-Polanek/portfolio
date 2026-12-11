import type { CSSProperties } from "react";
import { s } from "@/components/classes";
import { techLogos } from "@/content/tech-logos";

/** Endless row of tech logos (React Bits "Logo Loop" in plain CSS): two copies, track slides by -50%. */
export function LogoLoop() {
  return (
    <div className={s.logoLoop} aria-hidden="true">
      <ul className={s.logoTrack}>
        {[...techLogos, ...techLogos].map((logo, i) => (
          <li key={i} className={s.logo} title={logo.name} style={{ "--logo": logo.color ?? "var(--fg)" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width={26} height={26} fill="currentColor">
              <path d={logo.path} />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
