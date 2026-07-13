import { Reveal } from "../ui/Reveal";
import { GooglePlayBadge } from "../ui/Marks";

/** Closing call-to-action with the warm dawn glow bleeding up from the bottom. */
export function FinalCta() {
  return (
    <section className="section-pad wrap final">
      <div className="final-glow" />
      <Reveal>
        <div className="moon" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <use href="#moonMark" />
          </svg>
        </div>
        <h2>
          Better mornings <em>start tonight</em>.
        </h2>
        <p className="lead">
          Set one alarm at the right moment and feel the difference tomorrow. Cyclewake is coming soon
          to Google Play.
        </p>
        <div className="hero-cta">
          <GooglePlayBadge />
          <span className="soon">Launching soon</span>
        </div>
      </Reveal>
    </section>
  );
}
