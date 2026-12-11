<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

> The two blocks above are managed by `next dev`: it rewrites content inside the `<!-- BEGIN/END:nextjs-agent-* -->` markers. Add your own content outside the markers; never edit inside them.

## Stack

Next.js 16.5.1 (App Router, everything under `src/`), React 19.3.1, Tailwind CSS v4, shadcn/ui. **npm only** — `package-lock.json` exists; don't introduce pnpm/yarn/bun. Path alias `@/*` → `./src/*`.

## Commands

- `npm run dev` / `npm run build` / `npm start` — all use Turbopack (configured in `next.config.ts`).
- `npm run lint` — `eslint` flat config (`eslint.config.mjs`). **Currently fails with 2 pre-existing errors** (`react-hooks/set-state-in-effect` in `src/components/ui/carousel.tsx` and `src/hooks/use-mobile.ts`) plus an unused-import warning in `src/app/page.tsx`. These are not your regression — don't chase them unless asked, but don't add new ones.
- No test script, no typecheck script, no CI, no formatter. Verify with `npx tsc --noEmit` (passes today) then `npm run lint`; `npm run build` also runs the TypeScript check.

## Next 16 quirks (this repo)

- `next.config.ts` enables `cacheComponents: true` + `partialPrefetching: true` — the Cache Components model. Cached data uses `"use cache"` + `cacheLife()` directives; the old `fetch` caching semantics do not apply. Local docs: `node_modules/next/dist/docs/app/getting-started/caching.md`.
- React Compiler is on (`reactCompiler: true`): keep component renders pure — no mutations or side effects during render.
- Root layout is typed with the generated global `LayoutProps<"/">` instead of hand-written props types.

## shadcn/ui conventions

- `components.json` uses style `base-nova`: primitives are **Base UI (`@base-ui/react`), not Radix**. Don't add `@radix-ui/*` deps.
- `src/components/ui/*` are registry-generated. Add or update components with `npx shadcn add <component>` rather than hand-copying files; feature components go in `src/components/` (or co-located).
- `cn` is re-exported from the `cn` npm package via `src/lib/utils.ts` — it is not the usual clsx + tailwind-merge helper.
- Tailwind v4 is CSS-first: no `tailwind.config`, theme lives in `src/app/globals.css`, and CSS is processed through the `@tailwindcss/turbopack` loader rule in `next.config.ts`.
