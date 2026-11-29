import type { Metadata } from "next";
import Link from "next/link";
import { CuratedToolsGrid } from "@/components/CuratedToolsGrid";
import {
  getFeaturedTools,
  getToolsBySubdomain,
  SUBDOMAINS,
  TOOL_CATEGORIES,
} from "@/data/ecosystem";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: {
    absolute: "GSVA Lab — Free PDF, Image, Dev & Home Browser Tools",
  },
  description:
    "Use 139+ free browser-based PDF tools, PNG/image compressors, video converters, JSON/CSV utilities, and home calculators with zero server uploads.",
  keywords: [
    "free pdf tools",
    "compress pdf online free",
    "merge pdf without upload",
    "split pdf free",
    "free png compressor",
    "video to gif online",
    "free json formatter",
    "csv to json online",
    "paint calculator",
    "concrete calculator",
  ],
  alternates: {
    canonical: "https://gsvalab.com",
  },
  openGraph: {
    title: "GSVA Lab — Free PDF, Image, Dev & Home Browser Tools",
    description:
      "139+ fast, privacy-first browser utilities and home renovation calculators. Zero server uploads, zero logins, zero watermarks.",
    url: "https://gsvalab.com",
  },
};

export default function HomePage() {
  const toolsCategories = TOOL_CATEGORIES.filter(
    (c) => c.subdomainId === "tools",
  );
  const homeTools = getToolsBySubdomain("home");
  const featuredTools = getFeaturedTools();
  const latestGuides = GUIDES.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://gsvalab.com/#organization",
        name: "GSVA Lab",
        url: "https://gsvalab.com",
        email: "support@gsvalab.com",
        sameAs: [
          "https://tools.gsvalab.com",
          "https://home.gsvalab.com",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://gsvalab.com/#website",
        url: "https://gsvalab.com",
        name: "GSVA Lab",
        publisher: { "@id": "https://gsvalab.com/#organization" },
        description:
          "Parent brand hub and complete directory for GSVA Lab free browser PDF, image, developer, and home calculator tools.",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://gsvalab.com/directory?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "GSVA Lab Tool Categories",
        numberOfItems: TOOL_CATEGORIES.length,
        itemListElement: TOOL_CATEGORIES.map((cat, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: cat.name,
          url: cat.url,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Are GSVA Lab PDF, image, and developer tools completely free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All 139+ utilities across tools.gsvalab.com and home.gsvalab.com are free to use with no account required, no daily file caps, and no watermarks.",
            },
          },
          {
            "@type": "Question",
            name: "Do GSVA Lab tools upload my PDFs or images to a server?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Every utility processes files and inputs 100% locally inside your web browser memory using WebAssembly and native Web APIs with zero server uploads.",
            },
          },
          {
            "@type": "Question",
            name: "What tools are included in GSVA Lab?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "GSVA Lab includes free PDF tools (compress, merge, split, protect, edit), PNG and image compressors, video and audio converters, JSON/CSV/XML formatters, password generators, and home renovation calculators for paint, concrete, mulch, tile wastage, fencing, and gravel.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="studio-grid-bg relative border-b border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#121418] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#8E929B]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]"
              aria-hidden="true"
            />
            100% CLIENT-SIDE · 139+ TOOLS · ZERO UPLOADS
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-[#F5F5F7] sm:text-6xl sm:leading-[1.05]">
            Fast browser utilities. Zero server uploads.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#8E929B] sm:text-lg">
            GSVA Lab builds precision web tools that run directly in your
            browser memory. Process PDFs, images, video, code, and home
            renovation estimates with zero accounts, zero watermarks, and zero
            file uploads.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="https://tools.gsvalab.com"
              className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-6 py-3 text-sm font-semibold tracking-tight text-[#090A0C] transition-transform hover:scale-[1.02]"
            >
              Explore GSVA Tools
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://home.gsvalab.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#121418] px-6 py-3 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-white/30 hover:bg-[#171A20]"
            >
              Explore Home Tools
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-6 py-3 text-sm font-medium text-[#8E929B] transition-colors hover:border-white/[0.18] hover:text-[#F5F5F7]"
            >
              Browse Full Directory
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Ecosystem Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
              THE ECOSYSTEM
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl">
              Two specialized hubs. One privacy standard.
            </h2>
          </div>
          <Link
            href="/directory"
            className="text-sm font-medium text-[#8E929B] transition-colors hover:text-[#F5F5F7]"
          >
            View all {SUBDOMAINS.length} subdomains →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Featured Large Bento Card: tools.gsvalab.com */}
          <div className="bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#CCFF00] px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#090A0C]">
                  {SUBDOMAINS[0].badge}
                </span>
                <span className="font-mono text-xs text-[#8E929B]">
                  {SUBDOMAINS[0].host}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                {SUBDOMAINS[0].name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
                {SUBDOMAINS[0].description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {toolsCategories.map((cat) => (
                  <a
                    key={cat.id}
                    href={cat.url}
                    className="rounded-full border border-white/[0.08] bg-[#090A0C] px-3 py-1.5 text-xs text-[#F5F5F7] transition-colors hover:border-[#CCFF00]/60 hover:text-[#CCFF00]"
                  >
                    {cat.shortName}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <span className="font-mono text-xs text-[#8E929B]">
                {SUBDOMAINS[0].toolCountLabel}
              </span>
              <a
                href={SUBDOMAINS[0].url}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F7] hover:text-[#CCFF00]"
              >
                Launch tools.gsvalab.com ↗
              </a>
            </div>
          </div>

          {/* Featured Large Bento Card: home.gsvalab.com */}
          <div className="bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-white/[0.14] bg-[#090A0C] px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#CCFF00]">
                  {SUBDOMAINS[1].badge}
                </span>
                <span className="font-mono text-xs text-[#8E929B]">
                  {SUBDOMAINS[1].host}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                {SUBDOMAINS[1].name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
                {SUBDOMAINS[1].description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {homeTools.map((tool) => (
                  <li key={tool.id}>
                    <a
                      href={tool.url}
                      className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#090A0C] px-3.5 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-white/[0.2]"
                    >
                      <span className="truncate">{tool.name}</span>
                      <span
                        className="ml-2 text-[#8E929B]"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <span className="font-mono text-xs text-[#8E929B]">
                {SUBDOMAINS[1].toolCountLabel}
              </span>
              <a
                href={SUBDOMAINS[1].url}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F7] hover:text-[#CCFF00]"
              >
                Launch home.gsvalab.com ↗
              </a>
            </div>
          </div>

          {/* 3 Compact Bento Tiles */}
          <div className="bento-card p-6 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
              01 · ARCHITECTURE
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              100% Local Processing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
              Files, images, and inputs stay inside browser memory and local
              storage. Nothing is transmitted to an application server.
            </p>
          </div>

          <div className="bento-card p-6 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
              02 · ACCESSIBILITY
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              Zero Login or Watermarks
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
              Open any utility and get clean output immediately—no sign-up
              modals, no daily file caps, and no branded stamps.
            </p>
          </div>

          <div className="bento-card p-6 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
              03 · PERFORMANCE
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              Instant Browser Execution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
              Statically pre-rendered pages paired with WebAssembly and native
              Web APIs deliver near-instant results without upload queues.
            </p>
          </div>
        </div>
      </section>

      {/* Curated Tool Highlights */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
                CURATED LAUNCHPAD
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl">
                Popular tools across both subdomains
              </h2>
            </div>
            <Link
              href="/directory"
              className="text-sm font-medium text-[#8E929B] transition-colors hover:text-[#F5F5F7]"
            >
              Search all 139+ tools →
            </Link>
          </div>

          <div className="mt-8">
            <CuratedToolsGrid tools={featuredTools} />
          </div>
        </div>
      </section>

      {/* Latest Guides */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
                FIELD GUIDES
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl">
                Practical workflows &amp; estimators
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-sm font-medium text-[#8E929B] transition-colors hover:text-[#F5F5F7]"
            >
              Read all 12 guides →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {latestGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bento-card group flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/[0.08] bg-[#090A0C] px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#CCFF00]">
                      {guide.category}
                    </span>
                    <span className="font-mono text-xs text-[#8E929B]">
                      {guide.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F5F5F7] group-hover:text-white">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
                    {guide.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center text-xs font-semibold text-[#F5F5F7] group-hover:text-[#CCFF00]">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Category Index & FAQ */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
                ALL CATEGORIES
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7]">
                Free browser tools by category
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
                Jump straight to any category on{" "}
                <span className="text-[#F5F5F7]">tools.gsvalab.com</span> or{" "}
                <span className="text-[#F5F5F7]">home.gsvalab.com</span>—from
                free PDF tools and PNG compression to JSON, CSV, and home
                estimators.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {TOOL_CATEGORIES.map((cat) => (
                  <a
                    key={cat.id}
                    href={cat.url}
                    className="bento-card flex items-center justify-between px-4 py-3 text-sm font-medium text-[#F5F5F7] hover:text-[#CCFF00]"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-[#8E929B]" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#CCFF00]">
                FAQ
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7]">
                Frequently asked questions
              </h2>
              <div className="mt-6 space-y-4">
                <div className="bento-card p-5">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Are GSVA Lab PDF, image, and developer tools completely free?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8E929B]">
                    Yes. All 139+ utilities across tools.gsvalab.com and
                    home.gsvalab.com are free to use with no account required,
                    no daily file caps, and no watermarks.
                  </p>
                </div>
                <div className="bento-card p-5">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Do GSVA Lab tools upload my PDFs or images to a server?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8E929B]">
                    No. Every utility processes files and inputs 100% locally
                    inside your web browser memory using WebAssembly and native
                    Web APIs with zero server uploads.
                  </p>
                </div>
                <div className="bento-card p-5">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    What tools are included in GSVA Lab?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8E929B]">
                    GSVA Lab includes free PDF tools (compress, merge, split,
                    protect, edit), PNG and image compressors, video and audio
                    converters, JSON/CSV/XML formatters, password generators,
                    and home renovation calculators.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
