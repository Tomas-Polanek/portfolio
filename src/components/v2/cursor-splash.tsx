"use client";

import { useEffect, useState } from "react";
import SplashCursor from "@/components/react-bits/SplashCursor";
import { REDUCED_MOTION_QUERY } from "@/lib/media";

/** Amber fluid trail behind the content (React Bits Splash Cursor). Mouse only, not with reduced motion. */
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
      colors={light ? ["#b45309", "#d97706"] : ["#f59e0b", "#d97706", "#fbbf24"]}
      theme={light ? "light" : "dark"}
      rainbow={false}
      quality="low"
      intro={false}
      zIndex={-1}
    />
  );
}
