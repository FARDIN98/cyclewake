import Link from "next/link";
import { MoonMark } from "../ui/Marks";

/** Site footer. Internal links use next/link so they resolve from any route. */
export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <Link className="brand" href="/#top">
            <MoonMark />
            Cyclewake
          </Link>
          <p>
            The sleep-cycle smart alarm that wakes you at the right moment — and keeps your data on
            your device.
          </p>
        </div>
        <div className="foot-links">
          <div className="col">
            <small>Product</small>
            <Link href="/#why">Why cycles</Link>
            <Link href="/#features">Features</Link>
            <Link href="/#how">How it works</Link>
          </div>
          <div className="col">
            <small>Trust</small>
            <Link href="/privacy">Privacy</Link>
            <Link href="/#faq">FAQ</Link>
          </div>
          <div className="col">
            <small>Get</small>
            <a href="#">Google Play</a>
            <a href="mailto:founders@munchies.com.bd">Contact</a>
          </div>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Cyclewake · Made for better mornings.</span>
        <span>Android · Google Play</span>
      </div>
    </footer>
  );
}
