"use client";

import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Countdown/progress ring used across the phone mockups.
 *
 * `offset` is the final `stroke-dashoffset`. Pass `animateFrom` to draw the arc
 * on mount (the hero ring: 326.7 → 90 after a 550ms beat, matching the preview);
 * omit it for the static showcase rings.
 *
 * The animated values are derived during render from a single `started` flag
 * (flipped inside the delay timer) so we never call setState synchronously in an
 * effect.
 */
export function Ring({
  size,
  strokeWidth = 9,
  offset,
  animateFrom,
  children,
  style,
}: {
  size: number;
  strokeWidth?: number;
  offset: number;
  animateFrom?: number;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(false);
  const animated = animateFrom != null;

  useEffect(() => {
    if (!animated || reduce) return; // static ring, or no animation under reduced motion
    const id = setTimeout(() => setStarted(true), 550);
    return () => clearTimeout(id);
  }, [animated, reduce]);

  const dash = !animated || reduce || started ? offset : animateFrom;
  const transition =
    animated && started ? "stroke-dashoffset 2.4s cubic-bezier(.22,.61,.36,1)" : undefined;

  return (
    <div className="dial" style={{ width: size, height: size, ...style }}>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#1e1e28" strokeWidth={strokeWidth} />
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="url(#rg)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray="326.7"
          strokeDashoffset={dash}
          style={{ transition }}
        />
      </svg>
      <div className="center">{children}</div>
    </div>
  );
}
