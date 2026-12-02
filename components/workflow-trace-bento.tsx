"use client";

import * as React from "react";
import { CheckCircle2, Globe2, Play, Zap } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface WorkflowTraceBentoProps {
  heading?: string;
  replayable?: boolean;
  showLatencyChart?: boolean;
  className?: string;
}

const REGIONS = [
  { pop: "iad", p50: 41, p99: 84 },
  { pop: "fra", p50: 42, p99: 85 },
  { pop: "lhr", p50: 43, p99: 86 },
  { pop: "sfo", p50: 52, p99: 98 },
  { pop: "sin", p50: 61, p99: 114 },
  { pop: "hnd", p50: 58, p99: 109 },
  { pop: "syd", p50: 64, p99: 118 },
  { pop: "yyz", p50: 47, p99: 92 },
];

const PROVIDERS = [
  { id: "anthropic", name: "Anthropic", ttft: "89ms" },
  { id: "openai", name: "OpenAI", ttft: "96ms" },
  { id: "gemini", name: "Gemini", ttft: "74ms" },
  { id: "vllm", name: "Local vLLM", ttft: "52ms" },
];

export function WorkflowTraceBento({
  heading = "Deterministic Edge Runtime",
  replayable = true,
  showLatencyChart = true,
  className,
}: WorkflowTraceBentoProps) {
  const [selectedPop, setSelectedPop] = React.useState(REGIONS[1]);
  const [traceStep, setTraceStep] = React.useState(3);
  const [primary, setPrimary] = React.useState("anthropic");

  const replay = () => {
    setTraceStep(0);
    [1, 2, 3].forEach((n) => setTimeout(() => setTraceStep(n), n * 220));
  };

  return (
    <div
      className={cn(
        "w-full space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-zinc-950 dark:border-white/10 dark:bg-[#09090B] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">{heading}</h3>
        <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
          anycast-v2.4
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {showLatencyChart ? (
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-[#111114]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Globe2 className="h-3.5 w-3.5" />
                Edge p99
              </span>
              <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                {selectedPop.pop}: {selectedPop.p99}ms
              </span>
            </div>
            <div className="mt-4 flex h-24 items-end gap-1.5">
              {REGIONS.map((bar) => (
                <button
                  key={bar.pop}
                  type="button"
                  onMouseEnter={() => setSelectedPop(bar)}
                  onClick={() => setSelectedPop(bar)}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1 cursor-pointer"
                >
                  <span
                    style={{ height: `${Math.round((bar.p99 / 120) * 100)}%` }}
                    className={cn(
                      "w-full rounded-t transition-colors",
                      bar.pop === selectedPop.pop
                        ? "bg-emerald-500"
                        : "bg-zinc-200 dark:bg-zinc-800"
                    )}
                  />
                  <span className="font-mono text-[9px] text-zinc-400">
                    {bar.pop}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-[#111114]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Zap className="h-3.5 w-3.5" />
              Tool Trace
            </span>
            {replayable ? (
              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 text-[11px] dark:border-white/10 cursor-pointer"
              >
                <Play className="h-3 w-3" />
                Replay
              </button>
            ) : null}
          </div>
          <div className="mt-4 space-y-2">
            {[
              { name: "parse_intent", ms: "14ms" },
              { name: "query_sql", ms: "62ms" },
              { name: "lock_schema", ms: "9ms" },
            ].map((step, idx) => {
              const done = idx < traceStep;
              return (
                <div
                  key={step.name}
                  className={cn(
                    "flex items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono text-[11px]",
                    done
                      ? "border-emerald-500/35 bg-emerald-500/10"
                      : "border-zinc-200 text-zinc-400 dark:border-white/10"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2
                      className={cn(
                        "h-3 w-3",
                        done ? "text-emerald-500" : "text-zinc-400"
                      )}
                    />
                    {step.name}
                  </span>
                  <span>{done ? step.ms : "..."}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-[#111114]">
          <span className="text-xs font-medium text-zinc-500">
            Failover Routing
          </span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {PROVIDERS.map((prov) => {
              const active = prov.id === primary;
              return (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => setPrimary(prov.id)}
                  className={cn(
                    "rounded-lg border p-2 text-left text-xs cursor-pointer",
                    active
                      ? "border-emerald-500/45 bg-emerald-500/10"
                      : "border-zinc-200 dark:border-white/10"
                  )}
                >
                  <div className="font-semibold">{prov.name}</div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    {active ? "Primary" : "Standby"} · {prov.ttft}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkflowTraceBento;
