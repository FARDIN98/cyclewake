import { StatusBar } from "../StatusBar";
import { Ring } from "../Ring";

/** The "wake up" moment: a completed ring and gentle dismiss/snooze actions. */
export function AlarmScreen() {
  return (
    <>
      <StatusBar time="6:34" wifi={false} />
      <div className="app alarm-screen">
        <div className="lab">Time to wake</div>
        <div className="clock">6:34</div>
        <div className="sub" style={{ color: "var(--muted)", fontSize: ".8rem" }}>
          You completed 5 full cycles · 7h 30m
        </div>
        <Ring size={120} strokeWidth={8} offset={0}>
          <div style={{ fontSize: "1.5rem" }}>☀</div>
        </Ring>
        <div className="alarm-actions">
          <div className="abtn">Snooze 5m</div>
          <div className="abtn dis">Dismiss</div>
        </div>
      </div>
    </>
  );
}
