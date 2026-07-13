import { Reveal } from "../ui/Reveal";
import { Check } from "../ui/icons";

/** Privacy-by-architecture statement with a row of green-check pills. */
export function Privacy() {
  return (
    <section className="section-pad wrap privacy" id="privacy">
      <Reveal>
        <span className="eyebrow">Privacy by architecture</span>
        <p className="big">
          Your sleep stays <em>yours</em>. It never leaves your phone.
        </p>
        <p className="lead center">
          No account. No sign-up. No cloud. No analytics, no ad networks, no third-party trackers.
          Cyclewake has no servers to send your data to — because it has no servers at all.
        </p>
        <div className="plist">
          <span className="pill">
            <Check size={16} strokeWidth={2.2} />
            Works 100% offline
          </span>
          <span className="pill">
            <Check size={16} strokeWidth={2.2} />
            No personal identifiers
          </span>
          <span className="pill">
            <Check size={16} strokeWidth={2.2} />
            You own &amp; export your data
          </span>
          <span className="pill">
            <Check size={16} strokeWidth={2.2} />
            Open about permissions
          </span>
        </div>
      </Reveal>
    </section>
  );
}
