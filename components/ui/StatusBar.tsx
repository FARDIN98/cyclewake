/** iOS-style status bar for the phone mockups. Wifi glyph is optional. */
export function StatusBar({ time, wifi = true }: { time: string; wifi?: boolean }) {
  return (
    <div className="statusbar">
      <b>{time}</b>
      <span className="sig">
        <svg width="17" height="11" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        {wifi && (
          <svg width="16" height="11" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
            <path d="M8 11.4 5.9 8.9a3.4 3.4 0 0 1 4.2 0L8 11.4Z" />
            <path d="M8 6.1a6.4 6.4 0 0 1 4.5 1.8l1.3-1.5A8.4 8.4 0 0 0 8 4a8.4 8.4 0 0 0-5.8 2.4l1.3 1.5A6.4 6.4 0 0 1 8 6.1Z" />
          </svg>
        )}
        <svg width="24" height="12" viewBox="0 0 26 13" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="21" height="11" rx="3" stroke="currentColor" strokeWidth="1.2" opacity=".45" />
          <rect x="3" y="3" width="14" height="7" rx="1.5" fill="currentColor" />
          <rect x="24" y="4.5" width="2" height="4" rx="1" fill="currentColor" opacity=".45" />
        </svg>
      </span>
    </div>
  );
}
