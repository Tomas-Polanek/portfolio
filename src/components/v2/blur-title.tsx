"use client";

import { useReducedMotion } from "motion/react";
import BlurText from "@/components/react-bits/BlurText";

/**
 * Heading whose words blur in when scrolled into view (React Bits BlurText). The last word is set
 * in the mono face by CSS (.v2-blurTitle). With reduced motion it is a plain heading.
 */
export function BlurTitle({ as, id, text, className }: { as: "h1" | "h2"; id?: string; text: string; className: string }) {
  const reduced = useReducedMotion();
  if (reduced) {
    const Tag = as;
    const words = text.split(" ");
    const last = words.pop();
    return (
      <Tag id={id} className={className}>
        {words.length > 0 && `${words.join(" ")} `}
        <span className="v2-mono">{last}</span>
      </Tag>
    );
  }
  return (
    <BlurText
      as={as}
      id={id}
      text={text}
      className={`${className} v2-blurTitle`}
      delay={90}
      stepDuration={0.4}
      blur={8}
      distance={24}
      rootMargin="0px 0px -10% 0px"
    />
  );
}
