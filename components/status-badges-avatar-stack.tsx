"use client";

import * as React from "react";
import { Plus, Sparkles, Tag, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface StatusBadgesAvatarStackProps {
  className?: string;
}

const AVATARS = [
  { id: "pd", initials: "PD", name: "Paul Doros", role: "Founder", color: "bg-sky-500 text-zinc-950" },
  { id: "ev", initials: "EV", name: "Elena Vance", role: "Staff Design", color: "bg-emerald-500 text-zinc-950" },
  { id: "mc", initials: "MC", name: "Marcus Chen", role: "Edge Runtime", color: "bg-amber-500 text-zinc-950" },
  { id: "sl", initials: "SL", name: "Sofia Lind", role: "DX Engineer", color: "bg-indigo-500 text-white" },
];

const INITIAL_CHIPS = ["Next.js 15", "Tailwind v4", "MCP Stdio", "Framer Motion"];

export function StatusBadgesAvatarStack({ className }: StatusBadgesAvatarStackProps) {
  const [activeAvatar, setActiveAvatar] = React.useState(0);
  const [chips, setChips] = React.useState<string[]>(INITIAL_CHIPS);
  const [newChip, setNewChip] = React.useState("");

  const addChip = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newChip.trim();
    if (!cleaned || chips.includes(cleaned)) return;
    setChips((prev) => [...prev, cleaned]);
    setNewChip("");
  };

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="space-y-6">
        {/* Live Status Badges */}
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Semantic Status Pills
          </span>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Operational
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              Deploying v2.4
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Rate Limited
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-zinc-700 dark:border-white/12 dark:bg-zinc-900 dark:text-zinc-300">
              <Sparkles className="h-3 w-3 text-sky-500" />
              Pro
            </span>
          </div>
        </div>

        {/* Overlapping Avatar Stack */}
        <div className="border-t border-zinc-100 pt-5 dark:border-white/[0.06]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Interactive Team Stack
          </span>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center -space-x-2">
              {AVATARS.map((person, idx) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => setActiveAvatar(idx)}
                  aria-label={person.name}
                  className={cn(
                    "relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white font-mono text-xs font-bold transition-transform hover:z-10 hover:scale-105 dark:border-[#111114] cursor-pointer",
                    person.color,
                    activeAvatar === idx && "z-10 ring-2 ring-sky-500"
                  )}
                >
                  {person.initials}
                </button>
              ))}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-100 font-mono text-[11px] font-semibold text-zinc-600 dark:border-[#111114] dark:bg-zinc-900 dark:text-zinc-300">
                +12
              </span>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-white/[0.08] dark:bg-zinc-950">
              <span className="font-semibold">{AVATARS[activeAvatar].name}</span>{" "}
              <span className="text-zinc-500">&middot; {AVATARS[activeAvatar].role}</span>
            </div>
          </div>
        </div>

        {/* Removable Filter Chips */}
        <div className="border-t border-zinc-100 pt-5 dark:border-white/[0.06]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            <Tag className="h-3 w-3" />
            Editable Tag Chips
          </span>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200"
              >
                {chip}
                <button
                  type="button"
                  onClick={() => setChips((prev) => prev.filter((c) => c !== chip))}
                  aria-label={`Remove ${chip}`}
                  className="text-zinc-400 hover:text-rose-500 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <form onSubmit={addChip} className="mt-3 flex gap-2">
            <input
              type="text"
              value={newChip}
              onChange={(e) => setNewChip(e.target.value)}
              placeholder="Add tag..."
              aria-label="Add tag"
              className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-900 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StatusBadgesAvatarStack;
