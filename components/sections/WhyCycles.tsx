import { Reveal } from "../ui/Reveal";
import { SleepWave } from "../ui/SleepWave";

/** "The science, simply" — the sleep-cycle graph and its legend. */
export function WhyCycles() {
  return (
    <section className="section-pad wrap" id="why">
      <Reveal className="sec-head">
        <span className="eyebrow">The science, simply</span>
        <h2>
          It’s not how <span className="ser">long</span> you sleep. It’s <span className="ser">when</span>{" "}
          you wake.
        </h2>
        <p className="lead">
          Every ~90 minutes your body cycles through light, deep, and REM sleep. Wake mid-cycle and
          you feel drugged. Wake at the boundary — even after fewer hours — and you feel restored.
        </p>
      </Reveal>

      <Reveal className="wave-panel" delay={1}>
        <SleepWave />
        <div className="wave-legend">
          <span>
            <i className="lg" style={{ background: "#a78bfa" }} />
            One sleep cycle ≈ 90 min
          </span>
          <span>
            <i className="lg" style={{ background: "#ff3b52" }} />
            Waking here = groggy
          </span>
          <span>
            <i className="lg" style={{ background: "#5ee6a8" }} />
            Waking here = refreshed
          </span>
        </div>
      </Reveal>
    </section>
  );
}
