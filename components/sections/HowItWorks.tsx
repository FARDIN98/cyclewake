import { Reveal } from "../ui/Reveal";

/** Four-step "how it works" row with connecting arrows between steps. */
export function HowItWorks() {
  return (
    <section className="section-pad wrap" id="how">
      <Reveal className="sec-head center">
        <span className="eyebrow">How it works</span>
        <h2>Four taps to a better morning.</h2>
      </Reveal>
      <div className="steps">
        <Reveal className="step">
          <div className="n">1</div>
          <h3>Pick your cycles</h3>
          <p>Choose how many 90-minute cycles you want — 5 is the sweet spot at 7h 30m.</p>
        </Reveal>
        <Reveal className="step" delay={1}>
          <div className="n">2</div>
          <h3>Set the alarm</h3>
          <p>Cyclewake lands your wake time on the nearest cycle boundary and adds your fall-asleep buffer.</p>
        </Reveal>
        <Reveal className="step" delay={2}>
          <div className="n">3</div>
          <h3>Wake at the boundary</h3>
          <p>A soft sound ramps up right as a cycle ends — so you surface easily, not mid-dream.</p>
        </Reveal>
        <Reveal className="step" delay={3}>
          <div className="n">4</div>
          <h3>Rate &amp; it learns</h3>
          <p>A quick morning check-in tunes the app to your body over time.</p>
        </Reveal>
      </div>
    </section>
  );
}
