/**
 * Bespoke inline icons ported verbatim from the approved preview.
 * Kept as hand-authored SVGs (not an icon library) to preserve exact fidelity.
 * Feature icons share: viewBox 0 0 24 24, fill none, stroke currentColor, sw 1.8.
 */
import type { SVGProps } from "react";

type IconProps = { size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>;

function Base({
  size = 22,
  strokeWidth = 1.8,
  children,
  ...rest
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const Check = ({ size = 14, strokeWidth = 2.4, ...p }: IconProps) => (
  <Base size={size} strokeWidth={strokeWidth} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Base>
);

export const ArrowRight = ({ size = 18, strokeWidth = 2, ...p }: IconProps) => (
  <Base size={size} strokeWidth={strokeWidth} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const AlarmIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2 2M9 2h6M5 4 3 6M19 4l2 2" />
  </Base>
);

export const LearnsIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 2a10 10 0 1 0 10 10" />
    <path d="M12 7v5l3 2" />
    <path d="M22 2 12 12" />
  </Base>
);

export const SleepModeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3a6 6 0 0 0-6 6c0 3-1.5 4.5-2 5h16c-.5-.5-2-2-2-5a6 6 0 0 0-6-6Z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
    <line x1="3" y1="3" x2="21" y2="21" />
  </Base>
);

export const SleepDebtIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 8a4 4 0 1 0 0 8" />
    <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M6 6 4 4M20 4l-2 2" />
  </Base>
);

export const SunsetIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="13" r="4" />
    <path d="M12 3v2M12 21v-1M4 13H2M22 13h-2M5.6 6.6 4.2 5.2M18.4 6.6l1.4-1.4M3 20h18" />
  </Base>
);

export const SoundIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
  </Base>
);

export const WidgetIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="3" width="8" height="8" rx="2" />
    <rect x="13" y="3" width="8" height="8" rx="2" />
    <rect x="3" y="13" width="8" height="8" rx="2" />
    <rect x="13" y="13" width="8" height="8" rx="2" />
  </Base>
);
