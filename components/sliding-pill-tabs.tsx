"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Layers, Shield, Terminal } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SlidingPillTabsProps {
  defaultTab?: string;
  className?: string;
}

const PILL_TABS = [
  { id: "overview", label: "Overview", count: 16, summary: "16 standalone UI blocks installed across 8 categories." },
  { id: "mcp", label: "MCP Tools", count: 4, summary: "4 JSON-RPC stdio tools active for Cursor & Claude Code." },
  { id: "prompts", label: "Agent .md", count: 5, summary: "5 verified rule files ready to copy into .cursorrules or CLAUDE.md." },
];

const UNDERLINE_TABS = [
  { id: "preview", label: "Interactive State", icon: Layers },
  { id: "tokens", label: "Design Tokens", icon: Shield },
  { id: "cli", label: "Install CLI", icon: Terminal },
];

export function SlidingPillTabs({
  defaultTab = "overview",
  className,
}: SlidingPillTabsProps) {
  const [pillTab, setPillTab] = React.useState(defaultTab);
  const [underlineTab, setUnderlineTab] = React.useState("preview");
  const [railTab, setRailTab] = React.useState("api");

  const activePill = PILL_TABS.find((t) => t.id === pillTab) ?? PILL_TABS[0];

  return (
    <div
      className={cn(
        "w-full space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      {/* Variant 1: Segmented Pill Tabs */}
      <div className="space-y-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          01 · Spring Segmented Pill Tabs
        </div>
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-zinc-950">
          {PILL_TABS.map((t) => {
            const active = t.id === pillTab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setPillTab(t.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="sliding-pill-bg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-zinc-800"
                  />
                ) : null}
                <span className="relative z-10">{t.label}</span>
                <span className="relative z-10 rounded-full bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-300">
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePill.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 dark:border-white/[0.08] dark:bg-zinc-950/60 dark:text-zinc-300"
          >
            {activePill.summary}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Variant 2: Minimal Underline Tabs + Vertical Rail */}
      <div className="grid grid-cols-1 gap-6 border-t border-zinc-200 pt-5 md:grid-cols-2 dark:border-white/[0.08]">
        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            02 · Minimal Underline Tabs
          </div>
          <div className="flex border-b border-zinc-200 dark:border-white/10">
            {UNDERLINE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = underlineTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUnderlineTab(tab.id)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium cursor-pointer",
                    active ? "text-sky-600 dark:text-sky-400" : "text-zinc-500"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="underline-bar"
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-sky-500"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Active view: {underlineTab}
          </p>
        </div>

        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            03 · Vertical Settings Rail
          </div>
          <div className="flex gap-3">
            <div className="w-36 space-y-1">
              {[
                { id: "api", label: "API Keys" },
                { id: "mcp", label: "MCP Access" },
                { id: "webhooks", label: "Webhooks" },
              ].map((item) => {
                const active = railTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRailTab(item.id)}
                    className={cn(
                      "relative flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium cursor-pointer",
                      active ? "text-zinc-950 dark:text-white" : "text-zinc-500"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="vertical-rail-pill"
                        className="absolute inset-0 rounded-lg bg-sky-500/12"
                      />
                    ) : null}
                    <KeyRound className="relative z-10 h-3 w-3 text-sky-500" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-zinc-950/60 dark:text-zinc-300">
              settings.{railTab}.enabled = true
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlidingPillTabs;
