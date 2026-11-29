"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Tools", href: "https://tools.gsvalab.com", external: true },
  { label: "Home Tools", href: "https://home.gsvalab.com", external: true },
  { label: "Directory", href: "/directory", external: false },
  { label: "Guides", href: "/guides", external: false },
  { label: "About", href: "/about", external: false },
];

export function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="#121418"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="3"
      />
      <path d="M19 21H45V28H26V36H38V28H45V43H19V21Z" fill="#F5F5F7" />
      <rect x="38" y="28" width="7" height="15" fill="#CCFF00" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/[0.08]"
      style={{
        backgroundColor: "rgba(9, 10, 12, 0.72)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#F5F5F7] transition-opacity hover:opacity-90"
        >
          <BrandMark />
          <span className="text-[15px] font-semibold tracking-tight">
            GSVA Lab
          </span>
          <span className="hidden rounded-full border border-white/10 bg-[#121418] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8E929B] sm:inline-block">
            STUDIO
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              !item.external &&
              (pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href)));
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-[#8E929B] transition-colors hover:bg-white/[0.05] hover:text-[#F5F5F7]"
                >
                  {item.label}
                  <span className="text-[11px] opacity-60" aria-hidden="true">
                    ↗
                  </span>
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-white/[0.08] font-medium text-[#F5F5F7]"
                    : "text-[#8E929B] hover:bg-white/[0.05] hover:text-[#F5F5F7]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/directory"
            className="hidden rounded-full bg-[#CCFF00] px-4 py-1.5 text-xs font-semibold tracking-tight text-[#090A0C] transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            All 139+ Tools
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121418] text-[#F5F5F7] md:hidden"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.08] bg-[#090A0C] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#8E929B] hover:bg-white/[0.05] hover:text-[#F5F5F7]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-[#8E929B] hover:bg-white/[0.05] hover:text-[#F5F5F7]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
