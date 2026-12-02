# CLAUDE.md — Kestrel UI Workspace Guide

This project uses **Kestrel UI** (Next.js 15 App Router, React 19, Tailwind CSS v4, Framer Motion, TypeScript strict mode).

## Commands
- `npm run dev` — Start development server
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Production build + static generation

## Architecture Conventions
- Centralize product pricing, checkout URLs (Polar.sh), and brand strings inside `src/config/catalog.ts` or `src/config/site.ts`.
- In Next.js 15 dynamic route handlers (`[slug]/page.tsx`), always `await params` before reading `slug`.
- Keep interactive components marked with `'use client';` and ensure zero hydration mismatches on `next-themes` toggles (`mounted` guard).

## Using Kestrel UI MCP Server
If `kestrel-ui` MCP is configured in `.mcp.json`:
1. Call `list_components` or `search_components` to discover matching blocks.
2. Call `get_component_code` with the component `slug` to retrieve production-ready TSX and npm dependencies.
3. Call `get_agent_prompt` with `design-system-spec` for token verification.
