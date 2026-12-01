"use client";

import Link from "next/link";

export default function DeleteAccount() {
  return (
    <div
      className="min-h-screen px-6 py-20 md:px-16 lg:px-24"
      style={{ background: "var(--color-bg)", color: "var(--color-text-primary)" }}
    >
      <div className="max-w-[800px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm mb-10 no-underline transition-colors"
          style={{ color: "var(--color-text-secondary)" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <h1
          className="font-[family-name:var(--font-syne)] font-bold mb-8"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Delete Your Account
        </h1>

        <div className="space-y-8 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-white">How to delete your SHUT account</h2>
            <p>
              You can delete your SHUT account at any time. When you delete your account, all your personal
              data will be permanently removed from our servers within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-white">Option 1: From the app</h2>
            <ol className="list-decimal pl-6 mt-2 space-y-2">
              <li>Open the SHUT app</li>
              <li>Go to <strong>Settings</strong> (gear icon)</li>
              <li>Scroll down and tap <strong>&quot;Delete my account&quot;</strong></li>
              <li>Confirm the deletion</li>
            </ol>
            <p className="mt-3">Your account and all associated data will be deleted immediately.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-white">Option 2: By email</h2>
            <p>
              If you no longer have access to the app, you can request account deletion by sending an email to:
            </p>
            <p className="mt-3">
              <a
                href="mailto:selim.douib@shutdiffusion.com?subject=Account%20Deletion%20Request"
                className="underline font-semibold"
                style={{ color: "var(--color-accent-light)" }}
              >
                selim.douib@shutdiffusion.com
              </a>
            </p>
            <p className="mt-3">
              Please include the email address associated with your SHUT account. We will process your
              request within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-white">What data is deleted?</h2>
            <p>When you delete your account, the following data is permanently removed:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Your profile information (name, email, profile picture, bio)</li>
              <li>Your streaming history and replays</li>
              <li>Your followers and following lists</li>
              <li>Your likes and favorites</li>
              <li>Your chat messages</li>
              <li>Your donation history</li>
              <li>Your push notification tokens</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-white">Contact</h2>
            <p>
              If you have any questions about data deletion, please contact us at:{" "}
              <a
                href="mailto:selim.douib@shutdiffusion.com"
                className="underline"
                style={{ color: "var(--color-accent-light)" }}
              >
                selim.douib@shutdiffusion.com
              </a>
            </p>
          </section>

          <p className="text-sm mt-12" style={{ color: "var(--color-text-muted)" }}>
            Last updated: November 2026
          </p>
        </div>
      </div>
    </div>
  );
}
