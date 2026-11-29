import type { Metadata } from "next";
import { GuidesClient } from "@/components/GuidesClient";
import { GUIDE_CATEGORIES, GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Free Tool Guides: PDF, Image, Dev & Home Workflows",
  description:
    "Twelve practical guides on free client-side PDF editing, PNG compression, media conversion, developer utilities, and home material estimation.",
  keywords: [
    "free pdf guide",
    "how to compress png",
    "convert video to gif",
    "client-side browser tools",
    "paint calculator guide",
  ],
  alternates: {
    canonical: "https://gsvalab.com/guides",
  },
  openGraph: {
    title: "Free Tool Guides: PDF, Image, Dev & Home Workflows | GSVA Lab",
    description:
      "Step-by-step guides for free zero-upload PDF, image, video, developer, and home renovation tools.",
    url: "https://gsvalab.com/guides",
  },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
          EDITORIAL GUIDES
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
          Practical guides for private browser workflows.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#8E929B]">
          Step-by-step playbooks covering PDFs, media optimization, developer
          utilities, and home renovation math—linked directly to our zero-upload
          tools.
        </p>
      </div>

      <div className="mt-10">
        <GuidesClient guides={GUIDES} categories={GUIDE_CATEGORIES} />
      </div>
    </div>
  );
}
