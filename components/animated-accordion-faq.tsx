"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, Search, ChevronsUpDown } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: "Product" | "Licensing" | "Engineering";
}

export interface AnimatedAccordionFaqProps {
  title?: string;
  items?: FaqEntry[];
  className?: string;
}

const DEFAULT_FAQS: FaqEntry[] = [
  {
    id: "dependencies",
    category: "Engineering",
    question: "Are components tied to complex internal registries?",
    answer:
      "No. Every block is self-contained inside a single .tsx file with zero @/ path aliases—only react, framer-motion, lucide-react, clsx, and tailwind-merge.",
  },
  {
    id: "dark-mode",
    category: "Engineering",
    question: "How does Tailwind v4 dark mode work out of the box?",
    answer:
      "All components pair semantic zinc neutrals with @custom-variant dark (&:where(.dark, .dark *)); so toggling next-themes switches surfaces seamlessly without contrast drift.",
  },
  {
    id: "commercial",
    category: "Licensing",
    question: "Can I ship these templates for unlimited client projects?",
    answer:
      "Yes. Both Single Template and All-Access licenses cover unlimited production SaaS applications and client deployments. Only redistributing raw template packs as a competing kit is restricted.",
  },
  {
    id: "mcp-server",
    category: "Product",
    question: "What does the local stdio MCP server expose?",
    answer:
      "Cursor, Claude Code, Antigravity, and Windsurf gain local tools (list_components, search_components, get_component_code, get_agent_prompt) over JSON-RPC 2.0 with zero external API latency.",
  },
  {
    id: "updates",
    category: "Product",
    question: "How are future component drops delivered?",
    answer:
      "Pro + MCP and All-Access bundle holders receive updated .zip releases through Polar.sh whenever Doros Studio ships new interactive blocks or product templates.",
  },
];

const CATEGORIES = ["All", "Product", "Licensing", "Engineering"] as const;

export function AnimatedAccordionFaq({
  title = "Frequently Asked Questions",
  items = DEFAULT_FAQS,
  className,
}: AnimatedAccordionFaqProps) {
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = React.useState("");
  const [openIds, setOpenIds] = React.useState<string[]>([items[0]?.id ?? ""]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [items, category, query]);

  const allExpanded =
    filtered.length > 0 && filtered.every((item) => openIds.includes(item.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filtered.map((item) => item.id));
    }
  };

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
            <HelpCircle className="h-3.5 w-3.5" />
            Searchable Knowledge Base
          </span>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">{title}</h3>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.08] cursor-pointer"
        >
          <ChevronsUpDown className="h-3.5 w-3.5" />
          {allExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-sky-500 text-zinc-950 font-semibold"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-400 dark:hover:text-white"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter questions..."
            aria-label="Filter FAQ questions"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-1.5 pr-3 pl-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
      </div>

      <div className="mt-5 divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
        {filtered.length === 0 ? (
          <div className="p-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
            No matching questions found for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-xs sm:text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-50/80 dark:text-zinc-100 dark:hover:bg-white/[0.02] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="hidden rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 sm:inline-block dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                      {item.category}
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200",
                      isOpen && "rotate-180 text-sky-500"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default AnimatedAccordionFaq;
