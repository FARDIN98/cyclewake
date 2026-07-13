import { StatusBar } from "../StatusBar";
import { MoonMark } from "../Marks";
import { Ring } from "../Ring";
import { ArrowRight } from "../icons";

/** The main app screen shown in the hero phone: tonight's plan with the live countdown ring. */
export function HeroScreen() {
  return (
    <>
      <StatusBar time="11:04" />
      <div className="app">
        <div className="app-top">
          <MoonMark />
          Cyclewake
        </div>
        <div className="timecard">
          <div className="col">
            <small className="micro">Now</small>
            <div className="t">11:04 PM</div>
          </div>
          <div className="arrow">
            <ArrowRight size={24} strokeWidth={2} />
          </div>
          <div className="col wake" style={{ textAlign: "right" }}>
            <small className="micro">Wake up</small>
            <div className="t">6:34 AM</div>
          </div>
        </div>
        <div className="ring-wrap">
          <Ring size={170} strokeWidth={9} offset={90} animateFrom={326.7}>
            <div className="big">7h 30m</div>
            <div className="sub">5 sleep cycles</div>
          </Ring>
        </div>
        <div className="cycles">
          <div className="cyc">3</div>
          <div className="cyc">4</div>
          <div className="cyc on">5</div>
          <div className="cyc">6</div>
          <div className="cyc">7</div>
        </div>
        <div className="prog">
          <div className="row">
            <span>Today</span>
            <span>3 / 5 cycles</span>
          </div>
          <div className="bar">
            <i />
          </div>
        </div>
        <div className="set-btn">Set Alarm</div>
      </div>
    </>
  );
}
