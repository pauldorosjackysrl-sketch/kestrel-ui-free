"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Cpu, SlidersHorizontal } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface TogglesRadioCardsProps {
  className?: string;
}

const REGIONS = [
  { id: "edge", name: "Global Anycast", desc: "34 edge PoPs, 38ms avg", price: "Included" },
  { id: "dedicated", name: "Isolated VPC", desc: "SOC2 single-tenant pod", price: "+$49/mo" },
] as const;

export function TogglesRadioCards({ className }: TogglesRadioCardsProps) {
  const [region, setRegion] = React.useState<(typeof REGIONS)[number]["id"]>("edge");
  const [autoFailover, setAutoFailover] = React.useState(true);
  const [strictTypes, setStrictTypes] = React.useState(true);
  const [telemetry, setTelemetry] = React.useState(false);
  const [concurrency, setConcurrency] = React.useState(12);

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Accessible Form Controls
          </span>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">
            Switches, Radio Cards &amp; Sliders
          </h3>
        </div>
      </div>

      {/* Radio Cards */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {REGIONS.map((item) => {
          const active = region === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setRegion(item.id)}
              className={cn(
                "flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                active
                  ? "border-sky-500/50 bg-sky-500/[0.07]"
                  : "border-zinc-200 bg-zinc-50/70 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-950/60 dark:hover:border-white/20"
              )}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Cpu className="h-3.5 w-3.5 text-sky-500" />
                  {item.name}
                </div>
                <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {item.desc}
                </div>
                <div className="mt-2 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {item.price}
                </div>
              </div>
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  active ? "border-sky-500 bg-sky-500" : "border-zinc-300 dark:border-white/25"
                )}
              >
                {active ? <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" /> : null}
              </span>
            </button>
          );
        })}
      </div>

      {/* Spring Switches & Checkboxes */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/[0.08] dark:bg-zinc-950/60">
          <div>
            <div className="text-xs font-semibold">Auto Failover</div>
            <div className="text-[11px] text-zinc-500">Reroute on 5xx spikes</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoFailover}
            aria-label="Toggle Auto Failover"
            onClick={() => setAutoFailover((prev) => !prev)}
            className={cn(
              "relative flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer",
              autoFailover ? "bg-sky-500 justify-end" : "bg-zinc-300 dark:bg-zinc-700 justify-start"
            )}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="h-5 w-5 rounded-full bg-white shadow"
            />
          </button>
        </div>

        <div className="flex flex-col justify-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/[0.08] dark:bg-zinc-950/60">
          {[
            { label: "Enforce strict JSON schema", checked: strictTypes, toggle: () => setStrictTypes((p) => !p) },
            { label: "Anonymous usage telemetry", checked: telemetry, toggle: () => setTelemetry((p) => !p) },
          ].map((cb) => (
            <button
              key={cb.label}
              type="button"
              role="checkbox"
              aria-checked={cb.checked}
              onClick={cb.toggle}
              className="flex items-center gap-2.5 text-left text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                  cb.checked
                    ? "border-sky-500 bg-sky-500 text-zinc-950"
                    : "border-zinc-300 bg-white dark:border-white/20 dark:bg-zinc-900"
                )}
              >
                {cb.checked ? <Check className="h-3 w-3 stroke-[3]" /> : null}
              </span>
              <span>{cb.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Numeric Range Slider */}
      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-950/60">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Max Worker Concurrency</span>
          <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
            {concurrency} workers
          </span>
        </div>
        <input
          type="range"
          min={2}
          max={40}
          step={2}
          value={concurrency}
          onChange={(e) => setConcurrency(Number(e.target.value))}
          aria-label="Max Worker Concurrency"
          className="mt-3 w-full accent-sky-500 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default TogglesRadioCards;
