# Altab — Frontend

Production-grade React frontend for **Altab**, the AI-native ERP + CRM operating
system. Generated from `../PRD-altab-erp-crm.md` by the Frontend Architecture
Agent. MVP modules: CRM, Pipeline, Quote-to-Cash, Projects, Dashboard, AI. See
`OUTPUT/ia.md` for the full information architecture and the deferred-module
extension points.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router v6 · Zustand ·
React Hook Form · Zod · date-fns · Recharts · lucide-react · clsx ·
tailwind-merge · class-variance-authority.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run typecheck
```

## Project structure

```
src/
  components/
    ui/            Design-system primitives (Button, Card, DataTable, Modal…)
    PageHeader.tsx, MetricCard.tsx   Shared composed pieces
  layouts/         AppShell, Sidebar, Header, CommandPalette
  pages/           One file per route
  routes/
    navigation.ts  ← sidebar + command-palette source of truth (PRD-driven)
    router.tsx     ← React Router config (mirrors navigation.ts)
  hooks/           useAsync + domain hooks → { data, loading, error }
  stores/          Zustand: uiStore, authStore (+ domain stores per PRD)
  services/        client.ts (integration seam) + domain services
  fixtures/        Realistic mock data with stable, related IDs
  types/           Domain interfaces + relationships (typed foreign keys)
  lib/             cn(), formatters
  styles/          globals.css = design tokens (CSS variables)
```

## Design system

All theming lives in **`src/styles/globals.css`** as HSL CSS variables, mapped
into Tailwind in `tailwind.config.js`. Change a token once and it propagates
everywhere. Light/dark are both defined; toggle via the header (`uiStore`).
Breakpoints: `tablet` (768) · `desktop` (1024) · `wide` (1440); mobile is the
default.

## State management

- **UI state** → `uiStore` (sidebar, command palette, theme).
- **Session** → `authStore` (current user + `hasRole()` gating).
- **Server data** → fetched through hooks, not stored globally, so it stays
  fresh. Promote to a domain store only when shared across pages.

## Adding a module (what the agent does)

1. Add the entity interface(s) to `src/types/index.ts` (encode relations as IDs).
2. Add fixtures to `src/fixtures/`.
3. Add a service method in `src/services/` via `mockResource("/api/…", mock)`.
4. Add a hook in `src/hooks/` wrapping `useAsync`.
5. Build the page in `src/pages/`.
6. Register it in `src/routes/navigation.ts` **and** `src/routes/router.tsx`.

## Wiring a real backend

The only integration point is `src/services/client.ts`.

1. Set `VITE_API_BASE_URL` and `VITE_USE_MOCKS=false` in `.env.local`.
2. `mockResource(path, mock)` then calls `request(path)` (real `fetch`)
   instead of returning fixtures — no page/hook/store changes needed.

## Accessibility & UX

Semantic landmarks (`header`, `nav`, `main`), ARIA labels on icon buttons,
visible focus rings (`:focus-visible`), Escape-to-close modals, and a global
`⌘K` / `Ctrl+K` command palette.
