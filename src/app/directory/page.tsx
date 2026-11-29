import type { Metadata } from "next";
import { DirectoryClient } from "@/components/DirectoryClient";
import { ECOSYSTEM_TOOLS, TOOL_CATEGORIES } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "Free Online Tools Directory (139+ Browser Tools)",
  description:
    "Browse and search 139+ free browser utilities: PDF compressor & splitter, PNG optimizer, video to GIF, JSON/CSV tools, and home calculators.",
  keywords: [
    "free online tools directory",
    "free pdf tools",
    "free image tools",
    "browser developer tools",
    "home renovation calculators",
  ],
  alternates: {
    canonical: "https://gsvalab.com/directory",
  },
  openGraph: {
    title: "Free Online Tools Directory (139+ Browser Tools) | GSVA Lab",
    description:
      "Search 139+ zero-upload PDF, image, video, audio, developer, and home estimator tools across GSVA Lab.",
    url: "https://gsvalab.com/directory",
  },
};

export default function DirectoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GSVA Lab Complete Tool Directory",
    url: "https://gsvalab.com/directory",
    description:
      "Complete directory of verified client-side utilities and home calculators across GSVA Lab subdomains.",
    numberOfItems: ECOSYSTEM_TOOLS.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
            VERIFIED DIRECTORY
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
            Every GSVA Lab tool in one place.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#8E929B]">
            Filter across {ECOSYSTEM_TOOLS.length} browser-native utilities on{" "}
            <span className="text-[#F5F5F7]">tools.gsvalab.com</span> and{" "}
            <span className="text-[#F5F5F7]">home.gsvalab.com</span>. Every
            link opens directly in your browser with zero server uploads.
          </p>
        </div>

        <div className="mt-10">
          <DirectoryClient
            tools={ECOSYSTEM_TOOLS}
            categories={TOOL_CATEGORIES}
          />
        </div>
      </div>
    </>
  );
}
