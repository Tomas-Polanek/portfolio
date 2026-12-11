"use client";

import { useEffect, useState } from "react";
import SplashCursor from "@/components/react-bits/SplashCursor";
import { REDUCED_MOTION_QUERY } from "@/lib/media";

/** Faint deep-amber fluid trail on top of the Waves' own mouse ripple (React Bits Splash Cursor). Mouse only, not with reduced motion. */
export function CursorSplash() {
  const [on, setOn] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => {
      setOn(matchMedia("(pointer: fine)").matches && !matchMedia(REDUCED_MOTION_QUERY).matches);
      setLight(root.dataset.theme === "light");
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  if (!on) return null;
  return (
    <SplashCursor
      colors={light ? ["#92400e", "#b45309"] : ["#b45309", "#92400e"]}
      theme={light ? "light" : "dark"}
      rainbow={false}
      intensity={0.35}
      size={0.5}
      trail={0.4}
      swirl={1.5}
      clickSplash={false}
      quality="low"
      intro={false}
      zIndex={-1}
    />
  );
}
