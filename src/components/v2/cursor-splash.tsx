"use client";

import { useSyncExternalStore } from "react";
import SplashCursor from "@/components/react-bits/SplashCursor";
import { REDUCED_MOTION_QUERY } from "@/lib/media";

const noSubscribe = () => () => {};

/** Faint cobalt fluid trail on top of the Waves' own mouse ripple (React Bits Splash Cursor). Mouse only, not with reduced motion. */
export function CursorSplash() {
  // Read once on the client; the server renders nothing.
  const on = useSyncExternalStore(
    noSubscribe,
    () => matchMedia("(pointer: fine)").matches && !matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );

  if (!on) return null;
  return (
    <SplashCursor
      colors={["#2563eb", "#1d4ed8"]}
      theme="dark"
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
