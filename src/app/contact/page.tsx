import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Contact GSVA Lab for bug reports, tool requests, and general inquiries regarding tools.gsvalab.com and home.gsvalab.com.",
  alternates: {
    canonical: "https://gsvalab.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
        CONTACT &amp; SUPPORT
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
        Get in touch with GSVA Lab.
      </h1>

      <div className="bento-card mt-8 max-w-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#8E929B]">
          DIRECT SUPPORT EMAIL
        </p>
        <a
          href="mailto:support@gsvalab.com"
          className="mt-2 inline-block text-xl font-semibold text-[#CCFF00] hover:underline"
        >
          support@gsvalab.com
        </a>
        <p className="mt-3 text-sm leading-relaxed text-[#8E929B]">
          We typically respond within 2 business days. Because GSVA Lab tools
          run locally in your browser without server-side accounts, please
          include helpful reproduction details when reporting an issue.
        </p>
      </div>

      <div className="editorial-prose mt-10">
        <h2>Bug report guidelines</h2>
        <ul>
          <li>
            <strong>Exact tool URL:</strong> Include the page on{" "}
            <code>tools.gsvalab.com</code> or <code>home.gsvalab.com</code>{" "}
            where the issue occurred.
          </li>
          <li>
            <strong>Browser &amp; OS:</strong> Note your browser version (e.g.
            Chrome, Safari, Firefox) and device type.
          </li>
          <li>
            <strong>Sample input (non-sensitive):</strong> Describe the file
            format, approximate size, or calculator values that triggered the
            unexpected result.
          </li>
        </ul>

        <h2>Requesting a new utility</h2>
        <p>
          Have an idea for a privacy-first browser utility or a specialized
          material estimator? Email{" "}
          <a
            href="mailto:support@gsvalab.com"
            className="text-[#CCFF00] underline"
          >
            support@gsvalab.com
          </a>{" "}
          with the subject line <code>[Tool Request]</code> and a brief
          description of the workflow you want to automate.
        </p>
      </div>
    </div>
  );
}
