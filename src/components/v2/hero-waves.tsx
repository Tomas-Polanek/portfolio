"use client";

import { useEffect, useState } from "react";
import { Waves } from "./waves";

/**
 * Waves as one fixed layer behind the whole home page. Full strength in the hero, then CSS
 * (.v2-wavesBg) fades it to a quieter level behind the sections. Below the hero it renders at
 * 1x pixel ratio to save GPU. Follows <html data-theme> so the lines stay visible in light mode.
 */
export function HeroWaves() {
  const [light, setLight] = useState(false);
  const [below, setBelow] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setLight(root.dataset.theme === "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    const onScroll = () => setBelow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="v2-wavesBg" aria-hidden="true">
      <Waves
        lineColor={light ? "#18181b" : "#ffffff"}
        accentColor={light ? "#b45309" : "#f59e0b"}
        lightMode={light}
        spacing={12}
        amplitude={40}
        twist={1.5}
        speed={1.2}
        mouseRadius={175}
        bounce={0.65}
        scale={1.1}
        fade={0.35}
        opacity={light ? 0.55 : 0.4}
        dpr={below ? 1 : 1.5}
        mouseInteraction={false}
        clickRipple={false}
      />
    </div>
  );
}
