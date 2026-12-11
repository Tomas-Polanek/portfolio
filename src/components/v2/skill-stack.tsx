"use client";

import { useEffect, useRef, useState } from "react";
import { techLogos } from "@/content/tech-logos";
import { REDUCED_MOTION_QUERY } from "@/lib/media";

/** Chips for the stack: every tech logo, plus skills that have no logo. */
const CHIPS: { name: string; color: string | null; path?: string }[] = [
  ...techLogos,
  { name: "LLM API & RAG", color: null },
];

const PAD = 14;

/**
 * Skill chips that drop into a box and pile up; drag and throw them. matter-js loads only when the
 * box nears the viewport, and the physics stops while it is off screen. With reduced motion the
 * chips just sit in rows.
 */
export function SkillStack({ title, resetLabel }: { title: string; resetLabel: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [round, setRound] = useState(0);
  const [physics, setPhysics] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const Matter = await import("matter-js");
      if (cancelled) return;
      const { Engine, Runner, Bodies, Body, Composite, Mouse, MouseConstraint } = Matter;
      setPhysics(true);

      const engine = Engine.create({ enableSleeping: true });
      let width = box.clientWidth;
      let height = box.clientHeight;
      const wall = 600;
      const floor = Bodies.rectangle(width / 2, height - PAD + wall / 2, width * 4, wall, { isStatic: true });
      const left = Bodies.rectangle(PAD - wall / 2, 0, wall, height * 6, { isStatic: true });
      const right = Bodies.rectangle(width - PAD + wall / 2, 0, wall, height * 6, { isStatic: true });
      Composite.add(engine.world, [floor, left, right]);

      const chips = chipRefs.current.flatMap((el, i) => {
        if (!el) return [];
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const x = PAD + w / 2 + Math.random() * Math.max(1, width - 2 * PAD - w);
        const body = Bodies.rectangle(x, -h - i * 45, w, h, {
          chamfer: { radius: h / 2 },
          restitution: 0.3,
          friction: 0.6,
          frictionAir: 0.02,
          angle: (Math.random() - 0.5) * 0.6,
        });
        Composite.add(engine.world, body);
        return [{ el, body, w, h }];
      });

      const mouse = Mouse.create(box);
      // matter-js grabs the wheel by default, which would block page scrolling over the box.
      // Touch drags would block scrolling the page on phones, so chips are mouse-only.
      const handlers = mouse as unknown as Record<"mousewheel" | "mousemove" | "mousedown" | "mouseup", EventListener>;
      box.removeEventListener("wheel", handlers.mousewheel);
      box.removeEventListener("touchmove", handlers.mousemove);
      box.removeEventListener("touchstart", handlers.mousedown);
      box.removeEventListener("touchend", handlers.mouseup);
      Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2 } }));

      const runner = Runner.create();
      let frame = 0;
      const draw = () => {
        for (const { el, body, w, h } of chips) {
          el.style.transform = `translate3d(${body.position.x - w / 2}px, ${body.position.y - h / 2}px, 0) rotate(${body.angle}rad)`;
        }
        frame = requestAnimationFrame(draw);
      };
      const run = () => {
        Runner.run(runner, engine);
        frame = requestAnimationFrame(draw);
      };
      const pause = () => {
        Runner.stop(runner);
        cancelAnimationFrame(frame);
      };

      const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : pause()));
      visibility.observe(box);
      const resize = new ResizeObserver(() => {
        width = box.clientWidth;
        height = box.clientHeight;
        Body.setPosition(floor, { x: width / 2, y: height - PAD + wall / 2 });
        Body.setPosition(right, { x: width - PAD + wall / 2, y: 0 });
      });
      resize.observe(box);

      stop = () => {
        pause();
        visibility.disconnect();
        resize.disconnect();
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    // Load the physics only when the box is about to scroll in.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void start();
      },
      { rootMargin: "300px" },
    );
    near.observe(box);

    return () => {
      cancelled = true;
      near.disconnect();
      stop();
    };
  }, [round]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="v2-label">{title}</h3>
        {physics && (
          <button type="button" className="v2-navIcon" onClick={() => setRound((r) => r + 1)} aria-label={resetLabel} title={resetLabel}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        )}
      </div>
      {/* Readers get the plain list; the moving chips are decoration. */}
      <ul className="sr-only">
        {CHIPS.map((chip) => (
          <li key={chip.name}>{chip.name}</li>
        ))}
      </ul>
      <div ref={boxRef} className="v2-stack" data-physics={physics || undefined} aria-hidden="true" key={round}>
        {CHIPS.map((chip, i) => (
          <span
            key={chip.name}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
            className="v2-stackChip"
          >
            <span className="v2-stackIcon" style={{ color: chip.color ?? "#18181b" }}>
              {chip.path ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d={chip.path} />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
                </svg>
              )}
            </span>
            {chip.name}
          </span>
        ))}
      </div>
    </div>
  );
}
