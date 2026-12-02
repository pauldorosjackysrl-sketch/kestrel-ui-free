"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface PricingUsageCalculatorProps {
  currencySymbol?: string;
  proMonthlyPrice?: number;
  proYearlyPrice?: number;
  includedRuns?: number;
  overagePer10k?: number;
  className?: string;
}

export function PricingUsageCalculator({
  currencySymbol = "$",
  proMonthlyPrice = 49,
  proYearlyPrice = 39,
  includedRuns = 250_000,
  overagePer10k = 3,
  className,
}: PricingUsageCalculatorProps) {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");
  const [runs, setRuns] = React.useState<number>(250_000);

  const recommended =
    runs <= 25_000 ? "Starter" : runs <= 750_000 ? "Pro" : "Enterprise";

  const base = billing === "yearly" ? proYearlyPrice : proMonthlyPrice;
  const overage =
    Math.ceil(Math.max(0, runs - includedRuns) / 10_000) * overagePer10k;
  const total = base + overage;

  return (
    <div
      className={cn(
        "w-full space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-300">
            <Sparkles className="h-3 w-3" />
            Recommended: {recommended}
          </span>
          <h3 className="mt-2 text-lg font-semibold tracking-tight">
            Usage-Based AI Pricing Estimator
          </h3>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-white/10 dark:bg-zinc-950">
          {(["monthly", "yearly"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setBilling(mode)}
              className={cn(
                "relative rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer",
                billing === mode
                  ? "text-zinc-950 dark:text-white"
                  : "text-zinc-500"
              )}
            >
              {billing === mode ? (
                <motion.span
                  layoutId="calc-billing-pill"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                  className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-zinc-800"
                />
              ) : null}
              <span className="relative z-10">
                {mode === "monthly" ? "Monthly" : "Annual (-20%)"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-950/60">
        <div className="flex items-baseline justify-between font-mono tabular-nums">
          <span className="text-xs text-zinc-500">
            Monthly volume:{" "}
            <strong className="text-zinc-950 dark:text-zinc-100">
              {runs >= 1_000_000 ? "1.0M" : `${Math.round(runs / 1000)}k`} runs
            </strong>
          </span>
          <span className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
            {recommended === "Starter"
              ? `${currencySymbol}0 / mo`
              : recommended === "Enterprise"
                ? "Custom"
                : `${currencySymbol}${total} / mo`}
          </span>
        </div>
        <input
          type="range"
          min={10_000}
          max={1_000_000}
          step={10_000}
          value={runs}
          onChange={(e) => setRuns(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            name: "Starter",
            price: `${currencySymbol}0`,
            features: ["25k runs / mo", "BYOK provider keys", "7-day traces"],
          },
          {
            name: "Pro",
            price: `${currencySymbol}${base}`,
            highlight: true,
            features: [
              `${Math.round(includedRuns / 1000)}k runs included`,
              "3-provider failover",
              "Zero data retention",
            ],
          },
          {
            name: "Enterprise",
            price: "Custom",
            features: ["1M+ monthly runs", "Dedicated VPC", "SOC 2 + SAML SSO"],
          },
        ].map((tier) => (
          <div
            key={tier.name}
            className={cn(
              "rounded-xl border p-4",
              tier.highlight
                ? "border-emerald-500/45 bg-emerald-500/[0.04]"
                : "border-zinc-200 dark:border-white/10"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{tier.name}</span>
              {tier.name === recommended ? (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                  Best Fit
                </span>
              ) : null}
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tabular-nums">
              {tier.price}
              {tier.price !== "Custom" ? (
                <span className="text-xs font-normal text-zinc-500">/mo</span>
              ) : null}
            </div>
            <ul className="mt-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              {tier.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PricingUsageCalculator;
