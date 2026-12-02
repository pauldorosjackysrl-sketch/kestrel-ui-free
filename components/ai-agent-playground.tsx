"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Cpu,
  Loader2,
  Play,
  SlidersHorizontal,
  Square,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface AgentPreset {
  id: string;
  label: string;
  model: string;
  prompt: string;
  steps: Array<{ tool: string; detail: string; ms: number }>;
  markdown: string;
  json: Record<string, unknown>;
  tokens: number;
  latencyMs: number;
  cost: string;
}

export interface AIAgentPlaygroundProps {
  title?: string;
  defaultModel?: string;
  showTrace?: boolean;
  presets?: AgentPreset[];
  className?: string;
}

const DEFAULT_PRESETS: AgentPreset[] = [
  {
    id: "audit",
    label: "PR Security Audit",
    model: "kestrel-4.5-fast",
    prompt:
      "Audit diff #418 in packages/auth/session.ts for timing leaks and JWT validation gaps.",
    steps: [
      { tool: "git.fetch_diff", detail: "Loaded 142 lines across 2 files", ms: 42 },
      { tool: "security.ast_scan", detail: "Matched CWE-208 constant-time rule", ms: 118 },
      { tool: "patch.verify_ts", detail: "Validated minimal Buffer patch", ms: 182 },
    ],
    markdown: `Security Audit Summary (Diff #418)\n\n1. High — Non-constant-time HMAC check on line 44.\nReplace === comparison with crypto.timingSafeEqual.\n\n2. Medium — Pin algorithms: ["EdDSA"] inside jwtVerify().`,
    json: {
      status: "changes_requested",
      riskScore: 78,
      findings: ["CWE-208", "CWE-347"],
      zeroRetention: true,
    },
    tokens: 418,
    latencyMs: 342,
    cost: "$0.0014",
  },
  {
    id: "sql",
    label: "SQL Cohort Query",
    model: "claude-sonnet-4",
    prompt:
      "Compute 90-day net dollar retention by signup cohort and flag accounts with >30% contraction.",
    steps: [
      { tool: "warehouse.schema", detail: "Resolved billing_events columns", ms: 38 },
      { tool: "sql.plan_cte", detail: "Generated indexed window CTE", ms: 94 },
      { tool: "policy.read_only", detail: "Verified read-only AST guard", ms: 156 },
    ],
    markdown: `90-Day Cohort Retention Ready\n\n- Built indexed CTE across billing_events(org_id, mrr_cents)\n- Flagged 3 enterprise accounts dropping >30% in week 9.`,
    json: {
      dialect: "postgresql",
      readOnlyVerified: true,
      atRiskOrgs: 3,
    },
    tokens: 364,
    latencyMs: 288,
    cost: "$0.0011",
  },
];

const MODELS = ["kestrel-4.5-fast", "claude-sonnet-4", "gpt-4.1-mini"];

export function AIAgentPlayground({
  title = "kestrel-playground · edge-sandbox",
  defaultModel = "kestrel-4.5-fast",
  showTrace = true,
  presets = DEFAULT_PRESETS,
  className,
}: AIAgentPlaygroundProps) {
  const [presetId, setPresetId] = React.useState(presets[0]?.id ?? "audit");
  const [model, setModel] = React.useState(defaultModel);
  const [temperature, setTemperature] = React.useState(0.2);
  const [prompt, setPrompt] = React.useState(presets[0]?.prompt ?? "");
  const [tab, setTab] = React.useState<"response" | "json" | "sdk">("response");
  const [traceOpen, setTraceOpen] = React.useState(showTrace);
  const [status, setStatus] = React.useState<"ready" | "running" | "stopped">("ready");
  const [doneSteps, setDoneSteps] = React.useState(presets[0]?.steps.length ?? 0);
  const [output, setOutput] = React.useState(presets[0]?.markdown ?? "");
  const [copied, setCopied] = React.useState(false);

  const timers = React.useRef<number[]>([]);
  const activePreset = presets.find((p) => p.id === presetId) ?? presets[0];

  const clearTimers = React.useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  React.useEffect(() => {
    setModel(defaultModel);
  }, [defaultModel]);

  React.useEffect(() => {
    setTraceOpen(showTrace);
  }, [showTrace]);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  const runAgent = React.useCallback(
    (target: AgentPreset, currentPrompt: string) => {
      clearTimers();
      setStatus("running");
      setDoneSteps(0);
      setOutput("");

      target.steps.forEach((_, idx) => {
        const id = window.setTimeout(() => setDoneSteps(idx + 1), 160 * (idx + 1));
        timers.current.push(id);
      });

      const text =
        currentPrompt.trim() === target.prompt.trim()
          ? target.markdown
          : `Completed via ${model} (temp ${temperature.toFixed(1)}):\n\n${currentPrompt}`;

      const chunks = text.match(/[\s\S]{1,12}/g) ?? [text];
      const baseDelay = 160 * target.steps.length + 60;
      chunks.forEach((chunk, idx) => {
        const id = window.setTimeout(() => {
          setOutput((prev) => prev + chunk);
          if (idx === chunks.length - 1) setStatus("ready");
        }, baseDelay + idx * 16);
        timers.current.push(id);
      });
    },
    [clearTimers, model, temperature]
  );

  const jsonPayload = JSON.stringify(
    { model, temperature, ...activePreset.json },
    null,
    2
  );
  const sdkCode = `import { Kestrel } from "@kestrel/sdk";\n\nconst res = await kestrel.agents.execute({\n  model: "${model}",\n  temperature: ${temperature.toFixed(1)},\n  prompt: ${JSON.stringify(prompt)},\n});`;

  const activeCopyText =
    tab === "response" ? output : tab === "json" ? jsonPayload : sdkCode;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(activeCopyText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-xl dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {title}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setModel(p.model);
                setPrompt(p.prompt);
                runAgent(p, p.prompt);
              }}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                p.id === presetId
                  ? "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/35 dark:text-emerald-300"
                  : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.05]"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="space-y-4 border-b border-zinc-200 p-4 md:col-span-5 md:border-r md:border-b-0 dark:border-white/10">
          <div>
            <label className="mb-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              <Cpu className="h-3.5 w-3.5 text-emerald-500" />
              Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-white/10 dark:bg-zinc-950"
            >
              {MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-500" />
                Temperature
              </span>
              <span className="font-mono tabular-nums">{temperature.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="h-2 w-full cursor-pointer accent-emerald-500"
            />
          </div>

          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-zinc-950"
          />

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 dark:border-white/10 dark:bg-zinc-950/60">
            <button
              type="button"
              onClick={() => setTraceOpen((prev) => !prev)}
              className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                {traceOpen ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
                Tool Trace
              </span>
              <span className="font-mono text-[11px] text-emerald-500">
                {doneSteps}/{activePreset.steps.length}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {traceOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-zinc-200 p-3 dark:border-white/10"
                >
                  <div className="space-y-2">
                    {activePreset.steps.map((step, idx) => (
                      <div
                        key={step.tool}
                        className="flex items-center justify-between gap-2 font-mono text-[11px]"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          {idx < doneSteps ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          ) : status === "running" && idx === doneSteps ? (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-amber-500" />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-zinc-400" />
                          )}
                          {step.tool}
                        </span>
                        <span className="text-zinc-400">
                          {idx < doneSteps ? `${step.ms}ms` : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {status === "running" ? (
            <button
              type="button"
              onClick={() => {
                clearTimers();
                setStatus("stopped");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500/20 py-2.5 text-xs font-semibold text-amber-600 dark:text-amber-300 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="button"
              onClick={() => runAgent(activePreset, prompt)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Run Agent
            </button>
          )}
        </div>

        <div className="flex flex-col justify-between md:col-span-7">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 dark:border-white/10">
              <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
                {(["response", "json", "sdk"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium capitalize cursor-pointer",
                      tab === t
                        ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-500"
                    )}
                  >
                    {t === "sdk" ? "SDK" : t}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-300 cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="h-64 overflow-y-auto p-4 font-mono text-xs leading-6 whitespace-pre-wrap text-zinc-700 dark:text-zinc-300">
              {activeCopyText}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[11px] tabular-nums text-zinc-500 dark:border-white/10 dark:bg-zinc-950/60">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <Activity className="h-3 w-3" />
              {status}
            </span>
            <span>
              {activePreset.latencyMs}ms · {activePreset.tokens} tok · {activePreset.cost}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIAgentPlayground;
