"use client";

import Link from "next/link";
import { useState } from "react";
import type { Guide, GuideCategory } from "@/data/guides";

export function GuidesClient({
  guides,
  categories,
}: {
  guides: Guide[];
  categories: GuideCategory[];
}) {
  const [selected, setSelected] = useState<"All" | GuideCategory>("All");

  const filtered =
    selected === "All"
      ? guides
      : guides.filter((g) => g.category === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected("All")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            selected === "All"
              ? "bg-[#CCFF00] text-[#090A0C]"
              : "border border-white/[0.08] bg-[#121418] text-[#8E929B] hover:border-white/[0.18] hover:text-[#F5F5F7]"
          }`}
        >
          All ({guides.length})
        </button>
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#CCFF00] text-[#090A0C]"
                  : "border border-white/[0.08] bg-[#121418] text-[#8E929B] hover:border-white/[0.18] hover:text-[#F5F5F7]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {filtered.map((guide) => (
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
              <h2 className="mt-4 text-lg font-semibold tracking-tight text-[#F5F5F7]">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8E929B]">
                {guide.description}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
              <span className="font-mono text-[#8E929B]">
                {guide.cta.host}
              </span>
              <span className="font-semibold text-[#F5F5F7] group-hover:text-[#CCFF00]">
                Read guide →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
