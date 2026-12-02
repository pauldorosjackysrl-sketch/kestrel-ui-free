"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Copy,
  Cpu,
  FolderGit2,
  Search,
  Settings2,
  Trash2,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SmartDropdownMenuProps {
  models?: string[];
  tags?: string[];
  className?: string;
}

const DEFAULT_MODELS = [
  "kestrel-4.5-fast",
  "claude-sonnet-4",
  "gpt-4.1-mini",
  "gemini-2.5-flash",
];

const DEFAULT_TAGS = ["AI Agents", "MCP Ready", "Polar Billing", "Dark UI", "Next.js 15"];

export function SmartDropdownMenu({
  models = DEFAULT_MODELS,
  tags = DEFAULT_TAGS,
  className,
}: SmartDropdownMenuProps) {
  const [actionOpen, setActionOpen] = React.useState(false);
  const [modelOpen, setModelOpen] = React.useState(false);
  const [tagOpen, setTagOpen] = React.useState(false);

  const [modelQuery, setModelQuery] = React.useState("");
  const [selectedModel, setSelectedModel] = React.useState(models[0] ?? "kestrel-4.5-fast");
  const [selectedTags, setSelectedTags] = React.useState<string[]>(["AI Agents", "MCP Ready"]);
  const [lastEvent, setLastEvent] = React.useState("Select any dropdown below");

  const filteredModels = models.filter((m) =>
    m.toLowerCase().includes(modelQuery.trim().toLowerCase())
  );

  React.useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActionOpen(false);
        setModelOpen(false);
        setTagOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div
      className={cn(
        "w-full space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-white/[0.08]">
        <div>
          <h3 className="text-sm font-semibold tracking-tight">
            Smart Dropdown &amp; Combobox Kit
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Action menus with shortcuts, searchable model pickers &amp; multi-select filters.
          </p>
        </div>
        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-emerald-600 dark:border-white/10 dark:bg-zinc-950 dark:text-emerald-400">
          {lastEvent}
        </span>
      </div>

      <div className="grid min-h-[220px] grid-cols-1 gap-4 md:grid-cols-3">
        {/* 1. Command Action Menu */}
        <div className="relative rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            01 · Grouped Action Menu
          </div>
          <button
            type="button"
            onClick={() => {
              setActionOpen((p) => !p);
              setModelOpen(false);
              setTagOpen(false);
            }}
            className="inline-flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium hover:border-zinc-300 dark:border-white/12 dark:bg-zinc-900 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Settings2 className="h-3.5 w-3.5 text-sky-500" />
              Workspace Actions
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
          </button>

          <AnimatePresence>
            {actionOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                className="relative z-20 mt-2 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-white/12 dark:bg-zinc-900"
              >
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  Project
                </div>
                {[
                  { label: "Clone Repository", shortcut: "⌘C", icon: FolderGit2 },
                  { label: "Copy MCP Endpoint", shortcut: "⌘M", icon: Copy },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setLastEvent(item.label);
                        setActionOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-zinc-500" />
                        {item.label}
                      </span>
                      <kbd className="font-mono text-[10px] text-zinc-400">
                        {item.shortcut}
                      </kbd>
                    </button>
                  );
                })}
                <div className="my-1 border-t border-zinc-200 dark:border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    setLastEvent("Revoked preview token");
                    setActionOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Trash2 className="h-3.5 w-3.5" />
                    Revoke Token
                  </span>
                  <kbd className="font-mono text-[10px]">⌘⌫</kbd>
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* 2. Searchable Model Combobox */}
        <div className="relative rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            02 · Searchable Combobox
          </div>
          <button
            type="button"
            onClick={() => {
              setModelOpen((p) => !p);
              setActionOpen(false);
              setTagOpen(false);
            }}
            className="inline-flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs hover:border-zinc-300 dark:border-white/12 dark:bg-zinc-900 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Cpu className="h-3.5 w-3.5 text-emerald-500" />
              {selectedModel}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
          </button>

          <AnimatePresence>
            {modelOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                className="relative z-20 mt-2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/12 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-2 border-b border-zinc-200 px-2.5 py-2 dark:border-white/10">
                  <Search className="h-3.5 w-3.5 text-zinc-400" />
                  <input
                    value={modelQuery}
                    onChange={(e) => setModelQuery(e.target.value)}
                    placeholder="Filter models..."
                    className="w-full bg-transparent text-xs focus:outline-none"
                  />
                </div>
                <div className="p-1">
                  {filteredModels.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSelectedModel(m);
                        setModelOpen(false);
                        setLastEvent(`Model: ${m}`);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
                    >
                      <span>{m}</span>
                      {selectedModel === m ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : null}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* 3. Multi-Select Filter */}
        <div className="relative rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            03 · Multi-Select Tags
          </div>
          <button
            type="button"
            onClick={() => {
              setTagOpen((p) => !p);
              setActionOpen(false);
              setModelOpen(false);
            }}
            className="inline-flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium hover:border-zinc-300 dark:border-white/12 dark:bg-zinc-900 cursor-pointer"
          >
            <span>Filters ({selectedTags.length} selected)</span>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
          </button>

          <AnimatePresence>
            {tagOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                className="relative z-20 mt-2 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-white/12 dark:bg-zinc-900"
              >
                {tags.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        toggleTag(tag);
                        setLastEvent(`Toggled ${tag}`);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
                    >
                      <span>{tag}</span>
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded border",
                          active
                            ? "border-sky-500 bg-sky-500 text-zinc-950"
                            : "border-zinc-300 dark:border-white/20"
                        )}
                      >
                        {active ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default SmartDropdownMenu;
