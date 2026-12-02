"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Command, Info, Settings2, ShieldCheck, Sparkles, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface RichTooltipPopoverProps {
  className?: string;
}

type Placement = "top" | "right" | "bottom" | "left";

const PLACEMENT_CLASSES: Record<Placement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function RichTooltipPopover({ className }: RichTooltipPopoverProps) {
  const [hoveredTip, setHoveredTip] = React.useState<Placement | null>("top");
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [hoverCardOpen, setHoverCardOpen] = React.useState(false);
  const [autoSync, setAutoSync] = React.useState(true);
  const [digestAlerts, setDigestAlerts] = React.useState(true);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopoverOpen(false);
        setHoverCardOpen(false);
        setHoveredTip(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
            <Info className="h-3.5 w-3.5" />
            Floating Overlays &amp; Micro-Interactions
          </span>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">
            Tooltips, Rich Hover Cards &amp; Popovers
          </h3>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          Press Esc to close overlays
        </span>
      </div>

      {/* Section 1: Directional Spring Tooltips */}
      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Directional Spring Tooltips (Hover or Focus)
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 py-4">
          {(["top", "bottom", "left", "right"] as const).map((pos) => (
            <div
              key={pos}
              className="relative"
              onMouseEnter={() => setHoveredTip(pos)}
              onMouseLeave={() => setHoveredTip(null)}
            >
              <button
                type="button"
                onFocus={() => setHoveredTip(pos)}
                onBlur={() => setHoveredTip(null)}
                onClick={() => setHoveredTip((cur) => (cur === pos ? null : pos))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium capitalize text-zinc-800 shadow-xs transition-colors hover:border-sky-500/45 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-200 cursor-pointer"
              >
                <Command className="h-3 w-3 text-sky-500" />
                {pos} Tip
              </button>

              <AnimatePresence>
                {hoveredTip === pos ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.14 }}
                    role="tooltip"
                    className={cn(
                      "pointer-events-none absolute z-20 flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-xl dark:border-white/15",
                      PLACEMENT_CLASSES[pos]
                    )}
                  >
                    <span>Quick Action</span>
                    <kbd className="rounded border border-white/15 bg-white/10 px-1 py-0.5 font-mono text-[9px] text-sky-300">
                      ⌘K
                    </kbd>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Hover Card & Settings Popover */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div
          className="relative rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60"
          onMouseEnter={() => setHoverCardOpen(true)}
          onMouseLeave={() => setHoverCardOpen(false)}
        >
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Hover Status Card
          </div>
          <button
            type="button"
            onClick={() => setHoverCardOpen((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-900 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-100 cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            @kestrel/runtime
          </button>

          <AnimatePresence>
            {hoverCardOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="relative z-20 mt-3 rounded-xl border border-zinc-200 bg-white p-3.5 shadow-xl dark:border-white/15 dark:bg-[#16161A]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                    Edge Core v1.0
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
                    99.99% SLA
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Deterministic tool router across US-East, EU-Central, and Tokyo edge nodes.
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="relative rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Interactive Settings Popover
          </div>
          <button
            type="button"
            aria-expanded={popoverOpen}
            onClick={() => setPopoverOpen((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-400 cursor-pointer"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Workspace Preferences
          </button>

          <AnimatePresence>
            {popoverOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                className="relative z-20 mt-3 space-y-3 rounded-xl border border-zinc-200 bg-white p-3.5 shadow-xl dark:border-white/15 dark:bg-[#16161A]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Quick Toggles</span>
                  <button
                    type="button"
                    aria-label="Close popover"
                    onClick={() => setPopoverOpen(false)}
                    className="rounded p-0.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <label className="flex items-center justify-between gap-2 text-xs cursor-pointer">
                  <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    Auto-sync schema
                  </span>
                  <input
                    type="checkbox"
                    checked={autoSync}
                    onChange={(e) => setAutoSync(e.target.checked)}
                    className="accent-sky-500"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-xs cursor-pointer">
                  <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <Bell className="h-3.5 w-3.5 text-sky-500" />
                    Deploy alerts
                  </span>
                  <input
                    type="checkbox"
                    checked={digestAlerts}
                    onChange={(e) => setDigestAlerts(e.target.checked)}
                    className="accent-sky-500"
                  />
                </label>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default RichTooltipPopover;
