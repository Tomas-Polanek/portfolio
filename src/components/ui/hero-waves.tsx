"use client";

import { useEffect, useState } from "react";
import { Waves } from "@/components/react-bits/Waves";

/**
 * Waves as one fixed layer behind the whole home page. Full strength in the hero, then CSS
 * (.v2-wavesBg) fades it to a quieter level behind the sections. Below the hero it renders at
 * 1x pixel ratio to save GPU. Amber lines, cobalt where the cursor is.
 */
export function HeroWaves() {
  const [below, setBelow] = useState(false);

  useEffect(() => {
    const onScroll = () => setBelow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="v2-wavesBg" aria-hidden="true">
      <Waves
        lineColor="#d97706"
        accentColor="#3b6ff0"
        spacing={9}
        amplitude={40}
        twist={1.5}
        speed={1.6}
        mouseRadius={175}
        bounce={0.65}
        scale={1.1}
        fade={0}
        opacity={0.75}
        dpr={below ? 1 : 1.5}
      />
    </div>
  );
}
