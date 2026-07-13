import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Privacy Policy — Cyclewake",
  description:
    "Cyclewake collects no personal data. It has no servers and no analytics — everything stays on your device. Read the full privacy policy.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const UPDATED = "July 13, 2026";
const CONTACT = "founders@munchies.com.bd";

export default function PrivacyPolicy() {
  return (
    <main className="wrap section-pad">
      <article className="legal">
        <span className="eyebrow">Privacy</span>
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated {UPDATED}</p>

        <p className="lead-note">
          Cyclewake is built to have nothing to leak. It has no user accounts, no servers, and no
          third-party analytics or advertising. Everything the app knows about your sleep lives only
          on your device.
        </p>

        <h2>1. The short version</h2>
        <ul>
          <li>
            <strong>We do not collect any personal data.</strong> The app has no backend to send it
            to.
          </li>
          <li>
            <strong>No account, no sign-up.</strong> You never give us an email, name, or phone
            number.
          </li>
          <li>
            <strong>No analytics, no ads, no trackers.</strong> There are no third-party SDKs
            watching what you do.
          </li>
          <li>
            <strong>Works fully offline.</strong> Cyclewake does not require an internet connection
            to function.
          </li>
        </ul>

        <h2>2. Data the app stores on your device</h2>
        <p>
          To do its job, Cyclewake saves the following locally on your phone, in the app’s private
          storage:
        </p>
        <ul>
          <li>Your alarm settings and chosen number of sleep cycles.</li>
          <li>Your estimated and learned fall-asleep buffer.</li>
          <li>
            Your nightly history — cycles completed, hours slept, and any quality rating you enter.
          </li>
          <li>Your preferences (wake sound, Sleep Mode, Sunset Wind-Down, and similar options).</li>
        </ul>
        <p>
          This information never leaves your device unless <strong>you</strong> choose to export it
          (for example, saving your history as a CSV file and sharing it yourself). We cannot see it,
          and we have no way to retrieve it.
        </p>

        <h2>3. Device permissions</h2>
        <p>Cyclewake asks only for permissions it needs to run a reliable alarm:</p>
        <ul>
          <li>
            <strong>Alarms &amp; reminders / exact alarm:</strong> to ring at the precise cycle
            boundary, even when your phone is idle.
          </li>
          <li>
            <strong>Notifications:</strong> to show and sound the alarm and its foreground service.
          </li>
          <li>
            <strong>Run at startup:</strong> so a set alarm survives a reboot and re-arms itself.
          </li>
          <li>
            <strong>Do Not Disturb access (optional):</strong> only if you enable Sleep Mode, so the
            app can silence and then restore DND around your alarm.
          </li>
        </ul>
        <p>
          These permissions are used solely for the features described. They are never used to
          collect or transmit data.
        </p>

        <h2>4. No data sharing</h2>
        <p>
          Because Cyclewake has no servers and integrates no third-party analytics or advertising
          libraries, there is no data to share, sell, or disclose — to anyone, for any purpose.
        </p>

        <h2>5. Children’s privacy</h2>
        <p>
          Cyclewake does not knowingly collect any information from anyone, including children. As the
          app collects no personal data at all, it does not create a specific risk for children’s
          data.
        </p>

        <h2>6. Changes to this policy</h2>
        <p>
          If the app ever changes in a way that affects your privacy, we will update this page and
          revise the “last updated” date above. Continued use of the app after a change means you
          accept the revised policy.
        </p>

        <h2>7. Contact</h2>
        <p>
          Questions about this policy or your privacy? Email us at{" "}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <Link className="back" href="/">
          Back to home
          <ArrowRight size={16} strokeWidth={2} />
        </Link>
      </article>
    </main>
  );
}
