"use client";

import { useEffect, useRef } from "react";
import { Starfield } from "./Starfield";

/**
 * Fixed background layers behind all content: the night sky gradient, the
 * twinkling starfield, an aurora (pure CSS drift), and a dawn glow that fades in
 * as the reader nears the bottom of the page — the night→morning narrative.
 */
export function Atmosphere() {
  const dawnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dawn = dawnRef.current;
    if (!dawn) return;
    const docH = () => document.documentElement.scrollHeight - window.innerHeight;
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      const h = docH();
      const o = h > 0 ? Math.min(1, Math.max(0, (y / h - 0.55) / 0.4)) * 0.9 : 0;
      dawn.style.opacity = String(o);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="sky" />
      <Starfield />
      <div className="dawn-glow" ref={dawnRef} />
      <div className="aurora">
        <span className="a1" />
        <span className="a2" />
      </div>
    </>
  );
}
