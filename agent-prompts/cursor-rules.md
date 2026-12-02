---
description: Kestrel UI — Next.js 15, Tailwind CSS v4 & Framer Motion coding standards
globs: ["**/*.tsx", "**/*.ts", "src/app/globals.css"]
alwaysApply: true
---

# Kestrel UI Coding Rules (Cursor)

When generating or modifying UI components in this repository:

1. **Tailwind CSS v4 Dark Mode**
   - Ensure `src/app/globals.css` contains `@custom-variant dark (&:where(.dark, .dark *));`.
   - Use obsidian surfaces (`dark:bg-[#09090B]`, `dark:bg-[#111114]`) paired with `dark:border-white/10`.

2. **Typography & Numbers**
   - Always apply `tabular-nums` and `font-mono` to prices, token counters, latencies, and KPI numbers.
   - Use tight display tracking (`tracking-[-0.03em]`) on section headings.

3. **Standalone Component Portability**
   - Keep UI blocks inside `src/components/ui/` self-contained with `'use client';` at line 1 and inline `cn` (`clsx` + `tailwind-merge`).
   - Prefer `lucide-react` for icons and `framer-motion` (`layoutId`, `AnimatePresence`) for interactive transitions.

4. **Available Kestrel UI Blocks**
   - Free Primitives: `ai-agent-playground`, `magnetic-action-buttons`, `smart-dropdown-menu`, `sliding-pill-tabs`, `pricing-usage-calculator`, `workflow-trace-bento`, `spotlight-command-dock`.
   - Pro Blocks (via MCP `get_component_code`): `ai-prompt-composer`, `kpi-sparkline-grid`, `filterable-data-table`, `interactive-metric-cards`, `glass-modal-drawer`, `toast-notification-stack`, `smart-input-otp-form`, `interactive-quote-estimator`, `animated-changelog-timeline`.
