"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/media";

/**
 * Film grain over the page, after React Bits Noise (Background Studio, bg=noise): a 512 px canvas of
 * random grey pixels stretched over the viewport and redrawn every few frames. Still with reduced
 * motion, paused while the tab is hidden.
 */
export function Noise({
  alpha = 18,
  refresh = 3,
  tint = [1, 1, 1],
}: {
  alpha?: number;
  refresh?: number;
  /** Multiplier per channel (r, g, b), e.g. green for the no-signal TV look. */
  tint?: readonly [number, number, number];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const size = 512;
    canvas.width = canvas.height = size;
    const image = ctx.createImageData(size, size);
    const data = image.data;
    const [r, g, b] = tint;
    const draw = () => {
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = v * r;
        data[i + 1] = v * g;
        data[i + 2] = v * b;
        data[i + 3] = alpha;
      }
      ctx.putImageData(image, 0, 0);
    };
    draw();
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let frame = 0;
    let id = 0;
    const loop = () => {
      if (!document.hidden && ++frame % refresh === 0) draw();
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [alpha, refresh, tint]);

  return <canvas ref={ref} className="v2-noise" aria-hidden="true" />;
}
