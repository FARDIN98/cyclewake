import type { CSSProperties, ReactNode } from "react";

/**
 * iPhone 16 Pro mockup shell: titanium rail (via .phone gradient + pseudo side
 * buttons), rounded screen with Dynamic Island and gloss overlay. Screen content
 * is passed as children (a status bar + an .app block).
 */
export function PhoneFrame({
  width,
  className = "",
  style,
  children,
}: {
  width?: number | string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={`phone${className ? ` ${className}` : ""}`}
      style={{ ...(width ? { width } : null), ...style }}
    >
      <div className="screen">
        <div className="island" />
        {children}
      </div>
    </div>
  );
}
