"use client";

import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Reveal } from "../ui/Reveal";
import { GooglePlayBadge } from "../ui/Marks";
import { Check, ArrowRight } from "../ui/icons";
import { PhoneFrame } from "../ui/PhoneFrame";
import { HeroScreen } from "../ui/screens/HeroScreen";

/**
 * Hero. Moving the mouse across the section tilts the phone in 3D (disabled under
 * reduced motion); the copy and phone reveal on load via the staggered Reveal.
 */
export function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const tilt = tiltRef.current;
    if (reduce || !tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width - 0.5;
    const cy = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${cx * 11}deg) rotateX(${-cy * 11}deg)`;
  };

  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section className="hero wrap" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal as="span" className="eyebrow">
            Sleep-cycle smart alarm
          </Reveal>
          <Reveal as="h1" blur delay={1}>
            Wake up <span className="ser">refreshed</span>,<br />
            not groggy.
          </Reveal>
          <Reveal as="p" className="lead" delay={2}>
            Sleep runs in ~90-minute cycles. Cyclewake times your alarm to land at the <em>end</em> of
            one — so you rise clear-headed, even on less sleep.
          </Reveal>
          <Reveal className="chips" delay={2}>
            <span className="chip">
              <Check />
              No account
            </span>
            <span className="chip">
              <Check />
              No ads
            </span>
            <span className="chip">
              <Check />
              Works offline
            </span>
            <span className="chip">
              <Check />
              100% on your device
            </span>
          </Reveal>
          <Reveal className="hero-cta" delay={3}>
            <GooglePlayBadge />
            <a className="ghost" href="#why">
              See how it works <ArrowRight />
            </a>
          </Reveal>
        </div>

        <Reveal className="stage" delay={2}>
          <div className="tilt3d" ref={tiltRef}>
            <PhoneFrame className="float">
              <HeroScreen />
            </PhoneFrame>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
