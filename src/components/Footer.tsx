import Link from "next/link";
import { getToolsBySubdomain, TOOL_CATEGORIES } from "@/data/ecosystem";
import { BrandMark } from "./Navbar";

export function Footer() {
  const toolsCategories = TOOL_CATEGORIES.filter(
    (cat) => cat.subdomainId === "tools",
  );
  const homeTools = getToolsBySubdomain("home");

  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0C]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#F5F5F7]"
            >
              <BrandMark />
              <span className="text-base font-semibold tracking-tight">
                GSVA Lab
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8E929B]">
              Independent software studio building fast, zero-upload browser
              utilities and home material calculators.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#121418] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#8E929B]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]"
                aria-hidden="true"
              />
              100% CLIENT-SIDE EXECUTION
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F5F7]">
                GSVA Lab
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#8E929B]">
                <li>
                  <Link href="/directory" className="hover:text-[#F5F5F7]">
                    Full Tool Directory
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-[#F5F5F7]">
                    Editorial Guides
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#F5F5F7]">
                    About GSVA Lab
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#F5F5F7]">
                    Contact &amp; Support
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#F5F5F7]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#F5F5F7]">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F5F7]">
                GSVA Tools Categories
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#8E929B]">
                {toolsCategories.map((cat) => (
                  <li key={cat.id}>
                    <a href={cat.url} className="hover:text-[#F5F5F7]">
                      {cat.shortName}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F5F7]">
                GSVA Home Tools
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#8E929B]">
                <li>
                  <a
                    href="https://home.gsvalab.com"
                    className="hover:text-[#F5F5F7]"
                  >
                    Home Tools Hub
                  </a>
                </li>
                {homeTools.map((tool) => (
                  <li key={tool.id}>
                    <a href={tool.url} className="hover:text-[#F5F5F7]">
                      {tool.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="https://home.gsvalab.com/methodology"
                    className="hover:text-[#F5F5F7]"
                  >
                    Calculation Methodology
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#8E929B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GSVA Lab. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            gsvalab.com · tools.gsvalab.com · home.gsvalab.com
          </p>
        </div>
      </div>
    </footer>
  );
}
