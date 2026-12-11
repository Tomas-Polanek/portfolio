// Types for the React Bits LogoLoop source (LogoLoop.jsx, kept as published so it can be updated).
import type { CSSProperties, Key, ReactNode } from "react";

type Common = { title?: string; href?: string; hoverColor?: string; ariaLabel?: string };
export type LogoItem = (Common & { node: ReactNode }) | (Common & { src: string; alt?: string });

export type LogoLoopProps = {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  layout?: "line" | "wave" | "arc" | "orbit";
  bend?: number;
  focus?: number;
  magnify?: number;
  tiltX?: number;
  tiltY?: number;
  step?: boolean;
  muted?: number;
  labels?: "none" | "inline" | "below" | "hover";
  draggable?: boolean;
  scrollBoost?: number;
  intro?: boolean;
  renderItem?: (item: LogoItem, key: Key) => ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

export declare const LogoLoop: (props: LogoLoopProps) => ReactNode;
export default LogoLoop;
