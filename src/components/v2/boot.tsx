import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";

/**
 * Intro on every load: a short terminal "boot" (about 1.3 s, CSS only) that wipes away upwards.
 * It never takes clicks, is hidden from screen readers and is skipped under reduced motion.
 */
export function Boot({ t }: { t: Dictionary["boot"] }) {
  return (
    <div className="v2-boot" aria-hidden="true">
      <div className="v2-bootInner">
        <p className="v2-bootLine" style={{ "--i": 0 } as CSSProperties}>
          <span className="v2-faint">{site.homelabPrompt}$</span> {t.command}
        </p>
        {t.lines.map((line, i) => (
          <p key={line} className="v2-bootLine" style={{ "--i": i + 1 } as CSSProperties}>
            <span className="v2-bootOk">[ ok ]</span> {line}
          </p>
        ))}
        <div className="v2-bootBar">
          <span />
        </div>
      </div>
    </div>
  );
}
