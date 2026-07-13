import type { CSSProperties } from "react";

/**
 * Hidden SVG symbol/gradient definitions, rendered once in the root layout.
 * Everything else references these via <use href="#id" /> so the moon logo and
 * Google Play triangle stay single-source and pixel-identical everywhere.
 */
export function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <g id="moonMark">
          <path fill="url(#mg)" d="M22 4a12 12 0 1 0 6 22 10 10 0 0 1-6-18z" />
          <circle cx="24.5" cy="8" r="1.4" fill="#DDD6FE" />
          <circle cx="27.5" cy="12.5" r="1" fill="#DDD6FE" />
          <circle cx="21" cy="11" r=".8" fill="#DDD6FE" />
        </g>
        <g id="playTri">
          <path d="M2 2 22 22 2 42Z" fill="#00d2ff" />
          <path d="M2 2 30 18 22 22Z" fill="#00f076" />
          <path d="M2 42 30 26 22 22Z" fill="#ff3b52" />
          <path d="M30 18 38 22 30 26 22 22Z" fill="#ffce3d" />
        </g>
      </defs>
    </svg>
  );
}

/** Crescent-moon brand mark. Size is driven by the `.moon` class + context. */
export function MoonMark({ className = "" }: { className?: string }) {
  return (
    <span className={`moon${className ? ` ${className}` : ""}`} aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <use href="#moonMark" />
      </svg>
    </span>
  );
}

/**
 * "Get it on Google Play" badge. Rendered as a non-interactive visual element
 * because the app is not yet published — paired with the "Coming soon" pill this
 * avoids a dead link. Swap the <span> for an <a href={playUrl}> at launch.
 */
export function GooglePlayBadge({ style }: { style?: CSSProperties }) {
  return (
    <span
      className="play"
      role="img"
      aria-label="Get it on Google Play (coming soon)"
      style={style}
    >
      <svg className="tri" viewBox="0 0 40 44" aria-hidden="true">
        <use href="#playTri" />
      </svg>
      <span className="pt">
        <small>Get it on</small>
        <b>Google Play</b>
      </span>
    </span>
  );
}
