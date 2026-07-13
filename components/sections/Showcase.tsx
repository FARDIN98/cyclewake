import { Reveal } from "../ui/Reveal";
import { PhoneFrame } from "../ui/PhoneFrame";
import { AlarmScreen } from "../ui/screens/AlarmScreen";
import { TonightScreen } from "../ui/screens/TonightScreen";
import { HistoryScreen } from "../ui/screens/HistoryScreen";

/** Three phones showing the key screens: waking, planning tonight, and history. */
export function Showcase() {
  return (
    <section className="section-pad wrap">
      <Reveal className="sec-head center">
        <span className="eyebrow">Inside the app</span>
        <h2>Calm by design, dark by nature.</h2>
      </Reveal>
      <div className="showcase">
        <Reveal>
          <PhoneFrame width={238}>
            <AlarmScreen />
          </PhoneFrame>
          <div className="cap">
            <b>Wake up</b>Gentle, ramping — never a jolt
          </div>
        </Reveal>

        <Reveal className="lift" delay={1}>
          <PhoneFrame width={260}>
            <TonightScreen />
          </PhoneFrame>
          <div className="cap">
            <b>Tonight</b>Pick cycles, set in two taps
          </div>
        </Reveal>

        <Reveal delay={2}>
          <PhoneFrame width={238}>
            <HistoryScreen />
          </PhoneFrame>
          <div className="cap">
            <b>Every morning</b>Track cycles &amp; sleep debt
          </div>
        </Reveal>
      </div>
    </section>
  );
}
