"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Command,
  Copy,
  Play,
  Search,
  Terminal,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface CommandDockAction {
  id: string;
  label: string;
  hint: string;
  group: string;
}

export interface SpotlightCommandDockProps {
  placeholder?: string;
  hotkeyLabel?: string;
  actions?: CommandDockAction[];
  className?: string;
}

const DEFAULT_ACTIONS: CommandDockAction[] = [
  { id: "run-audit", label: "Run PR Security Audit", hint: "kestrel-4.5-fast", group: "Agent" },
  { id: "run-sql", label: "Run SQL Cohort Query", hint: "claude-sonnet-4", group: "Agent" },
  { id: "open-docs", label: "Open SDK Quickstart", hint: "/docs/quickstart", group: "Docs" },
  { id: "copy-cli", label: "Copy Install Command", hint: "npm i @kestrel/sdk", group: "Action" },
];

export function SpotlightCommandDock({
  placeholder = "Search agents, docs, or CLI actions...",
  hotkeyLabel = "⌘K",
  actions = DEFAULT_ACTIONS,
  className,
}: SpotlightCommandDockProps) {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(0);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const execute = (action: CommandDockAction) => {
    if (action.id === "copy-cli") {
      navigator.clipboard?.writeText("npm install @kestrel/sdk").catch(() => {});
    }
    setFeedback(`Executed: ${action.label}`);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && filtered.length > 0) {
      e.preventDefault();
      setSelected((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp" && filtered.length > 0) {
      e.preventDefault();
      setSelected((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && filtered[selected]) {
      e.preventDefault();
      execute(filtered[selected]);
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-2xl dark:border-white/12 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
        <Search className="h-4 w-4 text-zinc-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm placeholder:text-zinc-400 focus:outline-none"
        />
        <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-zinc-900">
          {hotkeyLabel}
        </kbd>
      </div>

      <div className="space-y-1 p-2">
        {filtered.map((item, idx) => {
          const active = idx === selected;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setSelected(idx)}
              onClick={() => execute(item)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                active
                  ? "bg-emerald-500/12 text-zinc-950 dark:text-white"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.04]"
              )}
            >
              <span className="flex items-center gap-2.5">
                {item.group === "Agent" ? (
                  <Play className="h-3.5 w-3.5 text-emerald-500" />
                ) : item.group === "Docs" ? (
                  <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-emerald-500" />
                )}
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block font-mono text-[11px] text-zinc-400">
                    {item.hint}
                  </span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {item.group}
                {active ? <ArrowRight className="h-3 w-3 text-emerald-500" /> : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500 dark:border-white/10 dark:bg-zinc-950/60">
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.span
              key={feedback}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 font-mono text-emerald-600 dark:text-emerald-400"
            >
              <Terminal className="h-3 w-3" />
              {feedback}
            </motion.span>
          ) : (
            <span className="inline-flex items-center gap-1">
              <Command className="h-3 w-3" /> Use ↑↓ and Enter to run
            </span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default SpotlightCommandDock;
