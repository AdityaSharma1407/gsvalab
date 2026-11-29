"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  EcosystemTool,
  SubdomainId,
  ToolCategory,
} from "@/data/ecosystem";

interface DirectoryClientProps {
  tools: EcosystemTool[];
  categories: ToolCategory[];
}

export function DirectoryClient({ tools, categories }: DirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [subdomainFilter, setSubdomainFilter] = useState<"all" | SubdomainId>(
    "all",
  );
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");
    if (initialQ) {
      setQuery(initialQ);
    }
  }, []);

  const visibleCategories = useMemo(() => {
    if (subdomainFilter === "all") return categories;
    return categories.filter((c) => c.subdomainId === subdomainFilter);
  }, [categories, subdomainFilter]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (subdomainFilter !== "all" && tool.subdomainId !== subdomainFilter) {
        return false;
      }
      if (categoryFilter !== "all" && tool.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.categoryName.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q) ||
        tool.subdomainHost.toLowerCase().includes(q)
      );
    });
  }, [tools, query, subdomainFilter, categoryFilter]);

  const handleSubdomainChange = (next: "all" | SubdomainId) => {
    setSubdomainFilter(next);
    setCategoryFilter("all");
  };

  return (
    <div>
      {/* Controls */}
      <div className="bento-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="directory-search" className="sr-only">
              Search all GSVA Lab tools
            </label>
            <input
              id="directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 139+ tools (e.g. compress pdf, paint, csv to json, bcrypt)..."
              className="w-full rounded-full border border-white/[0.1] bg-[#090A0C] px-5 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8E929B] focus:border-[#CCFF00] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${tools.length})` },
                { id: "tools", label: "tools.gsvalab.com" },
                { id: "home", label: "home.gsvalab.com" },
              ] as const
            ).map((pill) => {
              const active = subdomainFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleSubdomainChange(pill.id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#CCFF00] text-[#090A0C]"
                      : "border border-white/[0.08] bg-[#090A0C] text-[#8E929B] hover:border-white/[0.18] hover:text-[#F5F5F7]"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
              categoryFilter === "all"
                ? "bg-[#CCFF00] text-[#090A0C]"
                : "border border-white/[0.08] bg-[#090A0C] text-[#8E929B] hover:text-[#F5F5F7]"
            }`}
          >
            All Categories
          </button>
          {visibleCategories.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#CCFF00] text-[#090A0C]"
                    : "border border-white/[0.08] bg-[#090A0C] text-[#8E929B] hover:text-[#F5F5F7]"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#8E929B]">
        <p className="font-mono">
          Showing {filteredTools.length} of {tools.length} verified tools
        </p>
        {(query || subdomainFilter !== "all" || categoryFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSubdomainFilter("all");
              setCategoryFilter("all");
            }}
            className="font-medium text-[#CCFF00] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Tool Grid */}
      {filteredTools.length === 0 ? (
        <div className="bento-card mt-6 p-10 text-center">
          <p className="text-base font-medium text-[#F5F5F7]">
            No matching tools found.
          </p>
          <p className="mt-1 text-sm text-[#8E929B]">
            Try clearing your search or switching subdomains.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              className="bento-card group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/[0.08] bg-[#090A0C] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8E929B]">
                    {tool.categoryName}
                  </span>
                  <span className="font-mono text-[11px] text-[#8E929B] group-hover:text-[#CCFF00]">
                    {tool.subdomainHost} ↗
                  </span>
                </div>
                <h2 className="mt-3.5 text-base font-semibold tracking-tight text-[#F5F5F7]">
                  {tool.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#8E929B]">
                  {tool.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
