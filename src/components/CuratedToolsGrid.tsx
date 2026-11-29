"use client";

import { useState } from "react";
import type { EcosystemTool } from "@/data/ecosystem";

type TabKey = "all" | "tools" | "home";

export function CuratedToolsGrid({ tools }: { tools: EcosystemTool[] }) {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const filtered =
    activeTab === "all"
      ? tools
      : tools.filter((tool) => tool.subdomainId === activeTab);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: "All Highlights" },
    { key: "tools", label: "GSVA Tools" },
    { key: "home", label: "GSVA Home" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#CCFF00] text-[#090A0C]"
                  : "border border-white/[0.08] bg-[#121418] text-[#8E929B] hover:border-white/[0.18] hover:text-[#F5F5F7]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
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
                <span className="font-mono text-[11px] text-[#8E929B] transition-colors group-hover:text-[#CCFF00]">
                  {tool.subdomainHost} ↗
                </span>
              </div>
              <h3 className="mt-3.5 text-base font-semibold tracking-tight text-[#F5F5F7]">
                {tool.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#8E929B]">
                {tool.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
