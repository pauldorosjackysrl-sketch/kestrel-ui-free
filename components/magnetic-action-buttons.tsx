"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Loader2,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface MagneticActionButtonsProps {
  primaryLabel?: string;
  splitLabel?: string;
  copyCommand?: string;
  className?: string;
}

export function MagneticActionButtons({
  primaryLabel = "Launch Edge Agent",
  splitLabel = "Publish Release",
  copyCommand = "npx @kestrel/ui add buttons",
  className,
}: MagneticActionButtonsProps) {
  const [magOffset, setMagOffset] = React.useState({ x: 0, y: 0 });
  const [deployState, setDeployState] = React.useState<"idle" | "loading" | "done">("idle");
  const [splitOpen, setSplitOpen] = React.useState(false);
  const [splitMode, setSplitMode] = React.useState("Production");
  const [copied, setCopied] = React.useState(false);
  const [lastClick, setLastClick] = React.useState("Ready — click any button variant");

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setMagOffset({ x, y });
  };

  const triggerDeploy = () => {
    if (deployState === "loading") return;
    setDeployState("loading");
    setLastClick("Deploying edge bundle...");
    setTimeout(() => {
      setDeployState("done");
      setLastClick("Deployed cleanly in 420ms");
      setTimeout(() => setDeployState("idle"), 2000);
    }, 900);
  };

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(copyCommand).catch(() => {});
    setCopied(true);
    setLastClick(`Copied: ${copyCommand}`);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={cn(
        "w-full min-w-0 space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-white/[0.08]">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold tracking-tight">
            Modern Action Buttons Kit
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Magnetic, shimmer, async promise, split-dropdown &amp; copy-pill primitives.
          </p>
        </div>
        <span className="max-w-full truncate rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400">
          {lastClick}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. Magnetic Glow */}
        <div className="min-w-0 flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            01 · Magnetic Glow
          </span>
          <motion.button
            type="button"
            animate={{ x: magOffset.x, y: magOffset.y }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            onMouseMove={handleMagneticMove}
            onMouseLeave={() => setMagOffset({ x: 0, y: 0 })}
            onClick={() => setLastClick("Magnetic CTA clicked")}
            className="inline-flex max-w-full items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)] transition-colors hover:bg-emerald-400 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5 shrink-0 fill-current" />
            <span className="truncate">{primaryLabel}</span>
          </motion.button>
        </div>

        {/* 2. Shimmer Border */}
        <div className="min-w-0 flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            02 · Gradient Rim
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setLastClick("Gradient Rim clicked")}
            className="group relative inline-flex max-w-full overflow-hidden rounded-xl p-[1px] cursor-pointer"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-sky-500 via-emerald-400 to-sky-500 opacity-75 transition-opacity group-hover:opacity-100" />
            <span className="relative inline-flex items-center gap-2 rounded-[11px] bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              Unlock Pro + MCP
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.button>
        </div>

        {/* 3. Tactile Monochrome */}
        <div className="min-w-0 flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            03 · Tactile Spring
          </span>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setLastClick("Tactile Spring clicked")}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 cursor-pointer whitespace-nowrap"
          >
            Continue Setup
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </motion.button>
        </div>

        {/* 4. Async State Button */}
        <div className="min-w-0 flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            04 · Async Feedback
          </span>
          <button
            type="button"
            onClick={triggerDeploy}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap",
              deployState === "done"
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-white/12 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            )}
          >
            {deployState === "loading" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-500" />
            ) : deployState === "done" ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Rocket className="h-3.5 w-3.5 text-sky-500" />
            )}
            {deployState === "loading"
              ? "Deploying..."
              : deployState === "done"
                ? "Live on Edge"
                : "Deploy Build"}
          </button>
        </div>

        {/* 5. Split Action Dropdown */}
        <div className="relative min-w-0 overflow-visible flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            05 · Split Menu Action
          </span>
          <div className="relative inline-flex max-w-full rounded-xl shadow-sm">
            <button
              type="button"
              onClick={() => setLastClick(`${splitLabel} (${splitMode})`)}
              className="truncate rounded-l-xl bg-sky-500 px-3 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-sky-400 cursor-pointer whitespace-nowrap"
            >
              {splitLabel}: {splitMode}
            </button>
            <button
              type="button"
              onClick={() => setSplitOpen((prev) => !prev)}
              aria-label="Choose release target"
              className="shrink-0 rounded-r-xl border-l border-zinc-950/15 bg-sky-500 px-2 py-2.5 text-zinc-950 hover:bg-sky-400 cursor-pointer"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <AnimatePresence>
              {splitOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  className="absolute right-0 bottom-11 z-20 w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-xl dark:border-white/12 dark:bg-zinc-900"
                >
                  {["Production", "Preview", "Canary"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSplitMode(opt);
                        setSplitOpen(false);
                        setLastClick(`Target switched to ${opt}`);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
                    >
                      <span>{opt}</span>
                      {splitMode === opt ? <Check className="h-3 w-3 text-emerald-500" /> : null}
                    </button>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* 6. Copy Pill */}
        <div className="min-w-0 flex flex-col items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            06 · Copy CLI Pill
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 font-mono text-[11px] text-zinc-700 transition-colors hover:border-sky-500/40 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 cursor-pointer"
          >
            <span className="truncate">{copyCommand}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MagneticActionButtons;
