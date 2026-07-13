"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/*
 * Sleep-cycle graph. A faithful React port of the preview's hand-drawn SVG:
 * a sine wave dipping through deep sleep every ~90 min, a red "Groggy" marker
 * mid-cycle and a green "Refreshed" marker on a boundary. On scroll-in the line
 * draws itself, the markers fade in, and a glowing pulse travels the path.
 *
 * All geometry below is deterministic and computed once at module scope so the
 * server and client render byte-identical markup.
 */

const W = 1000;
const TOP = 70;
const BOT = 240;
const MID = (TOP + BOT) / 2;
const AMP = (BOT - TOP) / 2;
const CYCLES = 5;
const STEPS = CYCLES * 40;

type Pt = { x: number; y: number };
const PTS: Pt[] = [];
let PATH_D = "";
for (let i = 0; i <= STEPS; i++) {
  const f = i / STEPS;
  const x = f * W;
  const ph = f * CYCLES * Math.PI * 2;
  const depth = Math.sin(ph - Math.PI / 2);
  const remLift = 0.25 * Math.sin(ph * 0.5);
  const y = MID + (depth - remLift) * AMP * 0.82;
  PTS.push({ x, y });
  PATH_D += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
}

const GROGGY = PTS[Math.round(2.5 * 40)];
const REFRESHED = PTS[Math.round(4 * 40)];

const BOUNDARIES = Array.from({ length: CYCLES }, (_, idx) => {
  const c = idx + 1;
  return { c, bx: (c / CYCLES) * W, label: `${c * 90}m` };
});

function Marker({
  pt,
  color,
  label,
  up,
  visible,
}: {
  pt: Pt;
  color: string;
  label: string;
  up: boolean;
  visible: boolean;
}) {
  return (
    <g style={{ opacity: visible ? 1 : 0, transition: "opacity .6s ease" }}>
      <circle cx={pt.x} cy={pt.y} r={13} fill={color} opacity={0.16} className="mk-halo" />
      <circle cx={pt.x} cy={pt.y} r={6} fill={color} stroke="#0a0a0a" strokeWidth={2} />
      <text
        x={pt.x}
        y={up ? pt.y - 18 : pt.y + 30}
        textAnchor="middle"
        className="mk-lab"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

export function SleepWave() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(svgRef, { once: true, amount: 0.35 });

  const [len, setLen] = useState(0);
  const [marksVisible, setMarksVisible] = useState(false);
  const [pulse, setPulse] = useState<{ x: number; y: number; o: number } | null>(null);

  // Measure the path length after mount (inside rAF, so no setState in the effect
  // body). The panel sits far below the fold, so this runs long before it scrolls in.
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const raf = requestAnimationFrame(() => setLen(p.getTotalLength()));
    return () => cancelAnimationFrame(raf);
  }, []);

  // On scroll-in: reveal the markers, then send a glowing pulse down the path.
  // Every setState here lives inside a timer/rAF callback, never the effect body.
  useEffect(() => {
    if (!inView || len === 0) return;

    const marksTimer = setTimeout(() => setMarksVisible(true), reduce ? 0 : 1350);

    let pulseTimer: ReturnType<typeof setTimeout> | undefined;
    let pulseRaf = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    if (!reduce) {
      pulseTimer = setTimeout(() => {
        const p = pathRef.current;
        if (!p) return;
        const target = len * 0.8;
        const dur = 1300;
        let start: number | null = null;
        const step = (ts: number) => {
          if (start == null) start = ts;
          const k = Math.min(1, (ts - start) / dur);
          const point = p.getPointAtLength(target * k);
          setPulse({ x: point.x, y: point.y, o: 1 });
          if (k < 1) {
            pulseRaf = requestAnimationFrame(step);
          } else {
            setPulse((prev) => (prev ? { ...prev, o: 0 } : null));
            fadeTimer = setTimeout(() => setPulse(null), 900);
          }
        };
        pulseRaf = requestAnimationFrame(step);
      }, 1550);
    }

    return () => {
      clearTimeout(marksTimer);
      if (pulseTimer) clearTimeout(pulseTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (pulseRaf) cancelAnimationFrame(pulseRaf);
    };
  }, [inView, len, reduce]);

  // Derived draw state — no setState needed. Once measured, the line is dashed to
  // its full length and "drawn" by transitioning the offset to 0 when in view.
  const drawn = reduce || inView;
  const dashOffset = len === 0 ? undefined : reduce ? 0 : drawn ? 0 : len;
  const drawTransition =
    len > 0 && !reduce ? "stroke-dashoffset 2.2s cubic-bezier(.4,0,.2,1)" : undefined;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 300"
      width="100%"
      height="auto"
      role="img"
      aria-label="Sleep cycle graph showing a groggy wake point mid-cycle and a refreshed wake point at a cycle boundary"
    >
      <defs>
        <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset=".7" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#FF5A2C" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g>
        <text x={8} y={TOP - 6} className="axis-lab">
          REM / Light
        </text>
        <text x={8} y={BOT + 16} className="axis-lab">
          Deep
        </text>
        {BOUNDARIES.map(({ c, bx, label }) => (
          <g key={c}>
            <line
              x1={bx}
              x2={bx}
              y1={TOP - 14}
              y2={BOT + 8}
              stroke="rgba(255,255,255,.09)"
              strokeDasharray="3 5"
            />
            <text x={bx - 4} y={BOT + 34} textAnchor="end" className="axis-lab">
              {label}
            </text>
          </g>
        ))}
      </g>

      <path
        ref={pathRef}
        className="wpath"
        stroke="url(#wg)"
        d={PATH_D}
        style={{
          strokeDasharray: len || undefined,
          strokeDashoffset: dashOffset,
          transition: drawTransition,
        }}
      />

      <g>
        <Marker pt={GROGGY} color="#ff3b52" label="Groggy" up={false} visible={marksVisible} />
        <Marker pt={REFRESHED} color="#5ee6a8" label="Refreshed" up visible={marksVisible} />
        {pulse && (
          <circle
            r={5}
            fill="#fff"
            filter="url(#glow)"
            cx={pulse.x}
            cy={pulse.y}
            style={{ opacity: pulse.o, transition: "opacity .8s ease" }}
          />
        )}
      </g>
    </svg>
  );
}
