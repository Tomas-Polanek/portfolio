// Types for the React Bits BlurText source (BlurText.jsx; `as` and `id` are local additions).
import type { ElementType, ReactNode } from "react";

export type BlurTextProps = {
  text?: string;
  effect?: "blur" | "zoom" | "tilt" | "focus" | "drift";
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom" | "left" | "right";
  staggerFrom?: "start" | "center" | "end" | "random";
  trigger?: "view" | "load" | "hover" | "click";
  delay?: number;
  stepDuration?: number;
  loop?: boolean;
  loopDelay?: number;
  blur?: number;
  distance?: number;
  color?: string;
  fromColor?: string;
  focusOnHover?: boolean;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  onAnimationComplete?: () => void;
  as?: ElementType;
  id?: string;
};

declare const BlurText: (props: BlurTextProps) => ReactNode;
export default BlurText;
