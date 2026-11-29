import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the GSVA Lab Privacy Policy covering client-side browser execution, standard web server logs, and Google AdSense cookie disclosures.",
  alternates: {
    canonical: "https://gsvalab.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
        PRIVACY POLICY
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 font-mono text-xs text-[#8E929B]">
        Effective Date: November 2026 · Applies to gsvalab.com and subdomains
      </p>

      <div className="editorial-prose mt-8">
        <h2>1. Local Browser Execution (Zero File Uploads)</h2>
        <p>
          GSVA Lab utilities on <code>tools.gsvalab.com</code> and{" "}
          <code>home.gsvalab.com</code> are engineered to execute locally inside
          your web browser. Files you select (such as PDFs, images, audio,
          video, or CSV data) and calculator inputs are processed in local device
          memory or stored solely in your browser&apos;s{" "}
          <code>localStorage</code>. We do not upload, store, or inspect your
          processed files on GSVA Lab servers.
        </p>

        <h2>2. Standard Server &amp; Edge Logs</h2>
        <p>
          When you visit <code>gsvalab.com</code>, our static hosting provider
          (Vercel) may automatically record standard HTTP request metadata—such
          as IP address, browser user-agent, referring URL, and timestamp—for
          security, DDoS mitigation, and operational diagnostics.
        </p>

        <h2>3. Advertising &amp; Third-Party Cookies (Google AdSense)</h2>
        <p>
          To keep GSVA Lab utilities free to use without paywalls or logins, we
          may display advertisements served by Google AdSense or similar
          advertising partners. Third-party vendors, including Google, use
          cookies to serve ads based on a user&apos;s prior visits to this
          website or other websites on the internet.
        </p>
        <ul>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners
            to serve ads based on your visit to GSVA Lab and/or other sites.
          </li>
          <li>
            You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              className="text-[#CCFF00] underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              className="text-[#CCFF00] underline"
            >
              aboutads.info
            </a>
            .
          </li>
        </ul>

        <h2>4. Contact</h2>
        <p>
          If you have questions about this Privacy Policy, please email{" "}
          <a
            href="mailto:support@gsvalab.com"
            className="text-[#CCFF00] underline"
          >
            support@gsvalab.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
