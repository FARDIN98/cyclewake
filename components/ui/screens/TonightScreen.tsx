import { StatusBar } from "../StatusBar";
import { MoonMark } from "../Marks";
import { Ring } from "../Ring";
import { ArrowRight } from "../icons";

/** Showcase variant of tonight's plan — a static, partially-filled ring. */
export function TonightScreen() {
  return (
    <>
      <StatusBar time="11:04" wifi={false} />
      <div className="app">
        <div className="app-top">
          <MoonMark />
          Cyclewake
        </div>
        <div className="timecard">
          <div className="col">
            <small className="micro">Now</small>
            <div className="t">11:04</div>
          </div>
          <div className="arrow">
            <ArrowRight size={22} strokeWidth={2} />
          </div>
          <div className="col wake" style={{ textAlign: "right" }}>
            <small className="micro">Wake</small>
            <div className="t">6:34</div>
          </div>
        </div>
        <div className="ring-wrap">
          <Ring size={150} strokeWidth={9} offset={98}>
            <div className="big" style={{ fontSize: "1.6rem" }}>
              7h 30m
            </div>
            <div className="sub">5 cycles</div>
          </Ring>
        </div>
        <div className="cycles">
          <div className="cyc">3</div>
          <div className="cyc">4</div>
          <div className="cyc on">5</div>
          <div className="cyc">6</div>
          <div className="cyc">7</div>
        </div>
        <div className="set-btn">Set Alarm</div>
      </div>
    </>
  );
}
