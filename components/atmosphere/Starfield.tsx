"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Twinkling starfield on a fixed full-viewport canvas. All star data is
 * generated in the effect (client-only), so there is no SSR markup to mismatch.
 * Stars parallax slightly on scroll; twinkle is disabled under reduced motion.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0;
    let H = 0;
    let t = 0;
    let raf = 0;
    type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number; big: boolean };
    let stars: Star[] = [];

    const build = () => {
      stars = [];
      const n = Math.min(130, Math.floor((W * H) / 13000));
      for (let i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H * 1.3,
          r: Math.random() * 1.2 + 0.25,
          a: Math.random() * 0.45 + 0.15,
          tw: Math.random() * 0.02 + 0.004,
          ph: Math.random() * 6.28,
          big: Math.random() > 0.92,
        });
      }
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let al = reduce ? s.a : s.a + Math.sin(t * s.tw * 60 + s.ph) * 0.16;
        al = Math.max(0, Math.min(1, al));
        if (s.big) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = "rgba(167,139,250,.9)";
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = al;
        ctx.fillStyle = i % 8 === 0 ? "#c9b8ff" : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      if (!reduce) {
        t++;
        raf = requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      cv.style.transform = `translateY(${-(window.scrollY || 0) * 0.12}px)`;
    };

    window.addEventListener("resize", resize);
    if (!reduce) window.addEventListener("scroll", onScroll, { passive: true });
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return <canvas id="stars" ref={ref} aria-hidden="true" />;
}
