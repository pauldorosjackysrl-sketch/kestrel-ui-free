<div align="center">

# Kestrel UI Free — 13 Next.js 15 & Tailwind CSS v4 Components + AI Agent Rules

**Production-grade, zero-`@/` standalone React 19 UI components, Framer Motion micro-interactions, and drop-in `.md` coding rules for Cursor & Claude Code.**

[![Live Hub](https://img.shields.io/badge/Live_Hub-Kestrel_UI-0EA5E9?style=for-the-badge)](https://kestrel-ui-olive.vercel.app)
[![Kestrel Demo](https://img.shields.io/badge/Live_Demo-Kestrel_AI-10B981?style=for-the-badge)](https://kestrel.pauldorosjackysrl.com)
[![Pulse Demo](https://img.shields.io/badge/Live_Demo-Pulse_Admin-6366F1?style=for-the-badge)](https://pulse-admin-template.vercel.app)
[![Atelier Demo](https://img.shields.io/badge/Live_Demo-Atelier_Studio-F59E0B?style=for-the-badge)](https://atelier-agency-template.vercel.app)

![Kestrel UI Hub Preview](assets/01-hub-home.png)

</div>

---

## Why Kestrel UI?

Most component kits require fragile CLI scaffolding or pull dozens of transitive files across `@/` aliases. Every component in **Kestrel UI** is a **single self-contained `.tsx` file** built for **Next.js 15 + React 19 + Tailwind CSS v4 + Framer Motion**—ready to copy-paste by hand or serve directly to coding agents.

- **Zero `@/` coupling:** Each component imports only `react`, `framer-motion`, `lucide-react`, `clsx`, and `tailwind-merge`.
- **Dark & Light out of the box:** Designed around obsidian `#09090B` / `#111114` surfaces, hairline borders, and `tabular-nums`.
- **AI-Agent Native:** Includes `.cursor/rules/kestrel-ui.mdc` and `CLAUDE.md` plus public `/llms.txt` discovery endpoints.

---

## Quick Setup (1 Command)

```bash
npm install framer-motion lucide-react clsx tailwind-merge
```

Ensure `src/app/globals.css` includes Tailwind v4's class-based dark variant (for `next-themes`):

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

Then copy any file from [`components/`](./components) directly into `src/components/ui/`.

---

## Included 13 Free Components (MIT)

| Component | Category | Highlight | Interactive Preview |
|---|---|---|---|
| `ai-agent-playground.tsx` | AI & Agents | Model switcher, temp slider, tool-call trace & SDK tabs | [Live Preview](https://kestrel-ui-olive.vercel.app/components/ai-agent-playground) |
| `magnetic-action-buttons.tsx` | Primitives | Cursor magnetic glow, split dropdown & CLI copy pill | [Live Preview](https://kestrel-ui-olive.vercel.app/components/magnetic-action-buttons) |
| `smart-dropdown-menu.tsx` | Primitives | Grouped menu, searchable model combobox & filter popover | [Live Preview](https://kestrel-ui-olive.vercel.app/components/smart-dropdown-menu) |
| `sliding-pill-tabs.tsx` | Navigation | Spring `layoutId` pills, underline & vertical rail tabs | [Live Preview](https://kestrel-ui-olive.vercel.app/components/sliding-pill-tabs) |
| `pricing-usage-calculator.tsx` | Pricing | Monthly/Annual toggle + dynamic volume overage slider | [Live Preview](https://kestrel-ui-olive.vercel.app/components/pricing-usage-calculator) |
| `workflow-trace-bento.tsx` | AI & Agents | Latency bars, replayable step trace & provider failover | [Live Preview](https://kestrel-ui-olive.vercel.app/components/workflow-trace-bento) |
| `spotlight-command-dock.tsx` | Navigation | Keyboard `Cmd+K` dock with arrow-key selection | [Live Preview](https://kestrel-ui-olive.vercel.app/components/spotlight-command-dock) |
| `animated-accordion-faq.tsx` | Primitives | Searchable FAQ with category filter & expand/collapse all | [Live Preview](https://kestrel-ui-olive.vercel.app/components/animated-accordion-faq) |
| `rich-tooltip-popover.tsx` | Overlays | 4-placement spring tooltips, hover card & Escape popover | [Live Preview](https://kestrel-ui-olive.vercel.app/components/rich-tooltip-popover) |
| `confirm-alert-dialog.tsx` | Overlays | Typed-slug destructive delete guard & archive alert dialog | [Live Preview](https://kestrel-ui-olive.vercel.app/components/confirm-alert-dialog) |
| `status-badges-avatar-stack.tsx` | Primitives | Pulsing status pills, avatar stack & removable tag chips | [Live Preview](https://kestrel-ui-olive.vercel.app/components/status-badges-avatar-stack) |
| `toggles-radio-cards.tsx` | Forms | Spring switches, custom checkboxes, radio cards & slider | [Live Preview](https://kestrel-ui-olive.vercel.app/components/toggles-radio-cards) |
| `navigation-stepper-pagination.tsx` | Navigation | 4-step onboarding stepper, overflow breadcrumbs & pager | [Live Preview](https://kestrel-ui-olive.vercel.app/components/navigation-stepper-pagination) |

---

## Included Free Agent Prompt Rules

- [`agent-prompts/cursor-rules.md`](./agent-prompts/cursor-rules.md) → copy to `.cursor/rules/kestrel-ui.mdc`
- [`agent-prompts/claude-code.md`](./agent-prompts/claude-code.md) → copy to `CLAUDE.md`

---

## Upgrade to Pro + MCP Server ($79) or All-Access Lifetime ($149)

Unlock **17 additional Pro components**, the local zero-dependency **stdio MCP server** (`30` components + `6` agent prompts = `36` resources), all **6 `.md` agent rule files** (including Antigravity `SKILL.md`, Windsurf `.windsurfrules`, and Codex `AGENTS.md`), and all **3 complete Next.js 15 templates**:

| Feature | Free Starter (This Repo) | Pro + MCP Pack (**$79**) | All-Access Lifetime (**$149**) |
|---|---|---|---|
| **UI Components** | 13 Free TSX blocks | **All 30 TSX blocks** (13 Free + 17 Pro) | **All 30 TSX blocks + future drops** |
| **Local Stdio MCP Server** | — | Included (`node mcp-server/index.mjs`) | Included (`node mcp-server/index.mjs`) |
| **Agent `.md` Prompt Packs** | 2 (`Cursor`, `Claude Code`) | **All 6** (`Cursor`, `Claude`, `Antigravity`, `Windsurf`, `Codex`, `Design Spec`) | **All 6 + updates** |
| **Full Next.js 15 Templates** | — | — | **All 3 Live** (`Kestrel`, `Pulse Admin`, `Atelier Studio`) |
| **Commercial License** | MIT (Free blocks) | Unlimited SaaS & Client Sites | Unlimited SaaS & Client Sites forever |

👉 **[Explore Full Pricing & Live Demos →](https://kestrel-ui-olive.vercel.app/pricing)**

---

## AI Agent & `/llms.txt` Endpoints

- **Index:** `https://kestrel-ui-olive.vercel.app/llms.txt`
- **Full Reference:** `https://kestrel-ui-olive.vercel.app/llms-full.txt`
- **MCP Explorer & JSON Configs:** `https://kestrel-ui-olive.vercel.app/mcp`

Built by **Doros Studio** (`PAULDOROS JACKY SRL`) · [`paul.doros@pauldorosjackysrl.com`](mailto:paul.doros@pauldorosjackysrl.com)
