import { Reveal } from "../ui/Reveal";

/** FAQ built on native <details>/<summary> — accessible and zero-JS by default. */
export function Faq() {
  return (
    <section className="section-pad wrap" id="faq">
      <Reveal className="sec-head center">
        <span className="eyebrow">Questions</span>
        <h2>Good to know.</h2>
      </Reveal>
      <Reveal className="faq" delay={1}>
        <details open>
          <summary>
            Do I need an account or internet?<span className="pm" />
          </summary>
          <p>
            Neither. Cyclewake works fully offline and never asks you to sign up. Everything — your
            alarms, ratings, and history — lives only on your device.
          </p>
        </details>
        <details>
          <summary>
            What exactly is “split sleep”?<span className="pm" />
          </summary>
          <p>
            When you sleep in two or more segments — say, a few hours before Fajr and a nap afterward.
            Most trackers treat each segment as a separate, failed night. Cyclewake groups them into
            one sleep-day around your local sunset, so your cycle count and sleep debt stay accurate.
          </p>
        </details>
        <details>
          <summary>
            Will the alarm ring if my phone is locked or the app is closed?<span className="pm" />
          </summary>
          <p>
            Yes. Cyclewake uses a reliable Android foreground alarm that rings even when your phone is
            locked or the app has been swept away — and it self-heals after a reboot.
          </p>
        </details>
        <details>
          <summary>
            How does it know when I actually fall asleep?<span className="pm" />
          </summary>
          <p>
            You give it a starting estimate, then a quick morning check-in lets it learn. Over a few
            nights the adaptive buffer tunes to your real fall-asleep time, so the cycle math stays
            honest.
          </p>
        </details>
        <details>
          <summary>
            Is it really free? What’s the catch?<span className="pm" />
          </summary>
          <p>
            It’s free, with no ads and no tracking. There’s no catch — the app has no backend and
            collects nothing, so there’s nothing to monetize behind your back.
          </p>
        </details>
      </Reveal>
    </section>
  );
}
