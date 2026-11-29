import type { Metadata } from "next";
import Link from "next/link";
import { SUBDOMAINS } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "About GSVA Lab",
  description:
    "Learn how GSVA Lab builds zero-server, privacy-first browser utilities on tools.gsvalab.com and home estimators on home.gsvalab.com.",
  alternates: {
    canonical: "https://gsvalab.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
        ABOUT GSVA LAB
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
        Built for speed, privacy, and zero server overhead.
      </h1>

      <div className="editorial-prose mt-8">
        <p>
          GSVA Lab (<strong>gsvalab.com</strong>) is an independent software
          studio focused on single-purpose web utilities that execute
          completely inside your browser. Instead of routing documents, images,
          or project measurements through remote application servers, we lean on
          modern WebAssembly, Canvas, Web Audio, Web Crypto, and local browser
          storage.
        </p>

        <h2>Our two specialized subdomains</h2>
        <p>
          To keep navigation focused and fast, GSVA Lab organizes its catalog
          into two dedicated hubs:
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {SUBDOMAINS.map((sub) => (
          <a key={sub.id} href={sub.url} className="bento-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
              {sub.badge}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#F5F5F7]">
              {sub.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
              {sub.description}
            </p>
            <span className="mt-4 inline-block font-mono text-xs text-[#F5F5F7]">
              {sub.host} ↗
            </span>
          </a>
        ))}
      </div>

      <div className="editorial-prose mt-10">
        <h2>Engineering principles</h2>
        <ul>
          <li>
            <strong>Zero file uploads:</strong> Files you select on
            tools.gsvalab.com stay in local memory on your device.
          </li>
          <li>
            <strong>No accounts or watermarks:</strong> Every utility is open
            immediately without sign-up gates or branded output stamps.
          </li>
          <li>
            <strong>Static-first delivery:</strong> Pages pre-render cleanly for
            instant loading on desktop and mobile connections.
          </li>
        </ul>
        <p>
          Browse our{" "}
          <Link href="/directory" className="text-[#CCFF00] underline">
            complete tool directory
          </Link>{" "}
          or reach out via our{" "}
          <Link href="/contact" className="text-[#CCFF00] underline">
            contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
