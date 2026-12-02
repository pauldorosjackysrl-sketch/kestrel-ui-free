"use client";

import * as React from "react";
import { Check, ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface NavigationStepperPaginationProps {
  className?: string;
}

const STEPS = [
  { id: 1, title: "Workspace", hint: "Name & region" },
  { id: 2, title: "MCP Keys", hint: "Stdio token" },
  { id: 3, title: "Components", hint: "Pick 30 blocks" },
  { id: 4, title: "Deploy", hint: "Go live" },
];

export function NavigationStepperPagination({
  className,
}: NavigationStepperPaginationProps) {
  const [step, setStep] = React.useState(2);
  const [page, setPage] = React.useState(3);
  const [overflowOpen, setOverflowOpen] = React.useState(false);

  return (
    <div
      className={cn(
        "w-full space-y-6 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      {/* Breadcrumb Trail */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4 dark:border-white/[0.06]">
        <nav aria-label="Breadcrumb" className="relative flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer">
            Kestrel Cloud
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          <div className="relative">
            <button
              type="button"
              onClick={() => setOverflowOpen((prev) => !prev)}
              aria-label="Show hidden breadcrumbs"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 cursor-pointer"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </button>
            {overflowOpen ? (
              <div className="absolute top-full left-0 z-20 mt-1.5 w-40 rounded-xl border border-zinc-200 bg-white p-1.5 text-xs shadow-xl dark:border-white/12 dark:bg-[#16161A]">
                <div className="rounded-lg px-2.5 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.06] cursor-pointer">
                  Organizations
                </div>
                <div className="rounded-lg px-2.5 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.06] cursor-pointer">
                  EU-Central Cluster
                </div>
              </div>
            ) : null}
          </div>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          <span className="font-semibold text-zinc-950 dark:text-zinc-100">
            Production Release
          </span>
        </nav>

        <span className="font-mono text-[11px] text-sky-600 dark:text-sky-400">
          Step {step} / {STEPS.length}
        </span>
      </div>

      {/* Onboarding Stepper */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {STEPS.map((item) => {
          const completed = item.id < step;
          const current = item.id === step;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStep(item.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer",
                current
                  ? "border-sky-500/50 bg-sky-500/10"
                  : completed
                  ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                  : "border-zinc-200 bg-zinc-50/70 dark:border-white/[0.08] dark:bg-zinc-950/60"
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold",
                  completed
                    ? "bg-emerald-500 text-zinc-950"
                    : current
                    ? "bg-sky-500 text-zinc-950"
                    : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                )}
              >
                {completed ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : item.id}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold">{item.title}</div>
                <div className="truncate text-[10px] text-zinc-500">{item.hint}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-medium disabled:opacity-40 dark:border-white/10 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
          disabled={step === STEPS.length}
          className="inline-flex items-center gap-1 rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-sky-400 disabled:opacity-40 cursor-pointer"
        >
          Continue
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Pagination Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-white/[0.06]">
        <span className="font-mono text-xs tabular-nums text-zinc-500">
          Showing page {page} of 6
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer",
                page === num
                  ? "bg-sky-500 text-zinc-950"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]"
              )}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            onClick={() => setPage((p) => Math.min(6, p + 1))}
            disabled={page === 6}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default NavigationStepperPagination;
