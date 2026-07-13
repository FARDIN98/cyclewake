"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Scroll-reveal wrapper. Uses Motion's `useInView` to toggle the CSS `.rv`/`.in`
 * classes (defined in globals.css) rather than inline transforms — this keeps the
 * animation purely in CSS so it never fights element `:hover` transforms, and it
 * matches the approved preview's easing exactly.
 *
 * `delay` maps to the staggered `.d1`–`.d4` transition-delay classes.
 * Reduced-motion users (or the no-JS <noscript> fallback in layout) see content
 * immediately.
 */
export function Reveal({
  children,
  className = "",
  delay,
  blur = false,
  as: Tag = "div" as ElementType,
}: {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3 | 4;
  blur?: boolean;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();

  const cls = [
    "rv",
    blur && "blur",
    delay && `d${delay}`,
    (inView || reduce) && "in",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={cls}>
      {children}
    </Tag>
  );
}
