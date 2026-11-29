import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review the Terms of Service governing your use of GSVA Lab, tools.gsvalab.com, and home.gsvalab.com.",
  alternates: {
    canonical: "https://gsvalab.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
        TERMS OF SERVICE
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-3 font-mono text-xs text-[#8E929B]">
        Effective Date: November 2026
      </p>

      <div className="editorial-prose mt-8">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing <code>gsvalab.com</code>, <code>tools.gsvalab.com</code>,
          or <code>home.gsvalab.com</code>, you agree to these Terms of Service.
          If you do not agree, please discontinue use of the site.
        </p>

        <h2>2. Informational &amp; Utility Use</h2>
        <p>
          All browser utilities and home renovation estimators are provided on
          an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without
          warranties of any kind. While we strive for mathematical accuracy,
          material estimates (such as paint, concrete, gravel, tile, or fencing)
          are planning aids—always verify structural or commercial quantities
          with a licensed contractor or supplier before ordering.
        </p>

        <h2>3. Acceptable Use</h2>
        <p>
          You agree not to abuse, scrape, overload, or attempt to disrupt the
          static hosting infrastructure serving GSVA Lab. You retain full
          ownership and responsibility for any files or data you process
          locally in your browser.
        </p>

        <h2>4. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, GSVA Lab shall not be liable
          for any indirect, incidental, or consequential damages resulting from
          your use of our utilities or guides.
        </p>

        <h2>5. Contact</h2>
        <p>
          Questions regarding these terms may be sent to{" "}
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
