import { StatusBar } from "../StatusBar";

/** Morning history: weekly sleep-debt summary plus a few recent nights. */
export function HistoryScreen() {
  return (
    <>
      <StatusBar time="9:12" wifi={false} />
      <div className="app" style={{ gap: "11px" }}>
        <div className="app-top">History</div>
        <div className="wk">
          <span className="badge-track">On track this week</span>
          <div className="g">
            <div>
              <small>Avg cycles</small>
              <b>4.6</b>
            </div>
            <div>
              <small>Avg quality</small>
              <b>4.2★</b>
            </div>
          </div>
        </div>
        <div className="hrow">
          <div>
            <div className="d">Tonight</div>
            <div className="m">5 cycles · 7h 30m</div>
          </div>
          <div className="stars-rate">★★★★★</div>
        </div>
        <div className="hrow">
          <div>
            <div className="d">Yesterday</div>
            <div className="m">4 cycles · 6h 00m</div>
          </div>
          <div className="stars-rate">★★★★</div>
        </div>
        <div className="hrow">
          <div>
            <div className="d">Wed</div>
            <div className="m">5 cycles · 7h 30m</div>
          </div>
          <div className="stars-rate">★★★★★</div>
        </div>
        <div className="hrow">
          <div>
            <div className="d">Tue</div>
            <div className="m">3 cycles · 4h 30m</div>
          </div>
          <div className="stars-rate">★★★</div>
        </div>
      </div>
    </>
  );
}
