"use client";

import { Reveal } from "../ui/Reveal";
import {
  AlarmIcon,
  LearnsIcon,
  SleepModeIcon,
  SleepDebtIcon,
  SunsetIcon,
  SoundIcon,
  WidgetIcon,
} from "../ui/icons";

/**
 * Feature bento grid. A single mousemove listener on the grid drives the radial
 * "spotlight" that follows the cursor across whichever card it's over — the
 * card's `--mx/--my` custom properties feed the `::before` gradient in CSS.
 */
export function Features() {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="section-pad wrap" id="features">
      <Reveal className="sec-head">
        <span className="eyebrow">Everything in the app</span>
        <h2>
          A calm alarm that <span className="ser">learns you</span>.
        </h2>
        <p className="lead">
          Built for real sleep — the late nights, the naps, the split schedules. Every feature works
          fully offline.
        </p>
      </Reveal>

      <div className="bento" onMouseMove={onMove}>
        <Reveal className="card wide">
          <div className="ic">
            <AlarmIcon />
          </div>
          <h3>Set the perfect alarm in two taps</h3>
          <p>
            Pick 1–7 sleep cycles and Cyclewake counts backward from your wake time to the nearest
            cycle boundary — then shows a live countdown ring through the night.
          </p>
        </Reveal>

        <Reveal className="card third" delay={1}>
          <div className="ic">
            <LearnsIcon />
          </div>
          <h3>It learns your fall-asleep time</h3>
          <p>Tell it once, and the adaptive buffer refines itself night after night so the math stays honest.</p>
        </Reveal>

        <Reveal className="card mid">
          <span className="kbadge">Built for split sleep</span>
          <h3>Fajr &amp; nap aware</h3>
          <p>
            A pre-dawn sleep, then a nap after Fajr? Cyclewake groups both into one night’s budget —
            the only alarm that understands split sleep.
          </p>
          <div className="split">
            <span className="seg s1">Pre-Fajr</span>
            <span className="gap">Fajr ↑</span>
            <span className="seg s2">Nap</span>
          </div>
        </Reveal>

        <Reveal className="card third" delay={1}>
          <div className="ic">
            <SleepModeIcon />
          </div>
          <h3>Sleep Mode</h3>
          <p>Turns on Do-Not-Disturb while your alarm is set and restores it when you wake — automatically.</p>
        </Reveal>

        <Reveal className="card third" delay={2}>
          <div className="ic">
            <SleepDebtIcon />
          </div>
          <h3>Weekly sleep debt</h3>
          <p>See if you’re ahead, on track, or behind on cycles — and export every night as CSV.</p>
        </Reveal>

        <Reveal className="card warm mid">
          <div className="ic">
            <SunsetIcon />
          </div>
          <h3>Sunset Wind-Down</h3>
          <p>
            After sunset the screen warms to a gentle amber to protect your melatonin — so falling
            asleep gets easier, not harder.
          </p>
        </Reveal>

        <Reveal className="card third" delay={1}>
          <div className="ic">
            <SoundIcon />
          </div>
          <h3>5 gentle wake sounds</h3>
          <p>Gentle Rise, Morning Birds, Ocean Waves and more — volume ramps up slowly, never a jolt.</p>
        </Reveal>

        <Reveal className="card third" delay={2}>
          <div className="ic">
            <WidgetIcon />
          </div>
          <h3>Home-screen widget</h3>
          <p>Your next alarm and tonight’s cycle progress, right on your home screen.</p>
        </Reveal>
      </div>
    </section>
  );
}
