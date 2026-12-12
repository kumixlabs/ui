# AGENTS.md

## Tooling & Setup

- **Always use `bun`, never `npm`/`yarn`.** Package manager is `bun@1.4.5`.
- TypeScript is a root-only devDependency. Workspaces use the root `tsc`.

## Package Layout & Architecture

- `packages/ui` (`@kumix/ui`): Published package. Per-file ESM exports only (no barrel `index.ts` files). Only `.tsx` files under `components/` are tsdown entries — `.ts` parts (`context.ts`, `model.ts`, `messages.ts`, …) are bundled into their entry and never importable; `dir/index.tsx` publishes as `@kumix/ui/<group>/<dir>`.
  - `components/ui/` — shadcn/ui (Base UI, base-nova). Add via `bunx shadcn@latest add <name>` (inside `packages/ui`). Docs: [ui.shadcn.com](https://ui.shadcn.com/docs/components)
  - `components/reui/` — ReUI registry. Add via `bunx shadcn@latest add @reui/<name>`. Docs: [reui.io](https://reui.io/docs). Multi-file dirs: `code-block/` (entry `code-block.tsx` + `code-block-highlight.tsx`), `data-grid/` (entry `data-grid.tsx`; parts include `data-grid-table.tsx`, `data-grid-table-virtual.tsx`, `data-grid-cell-selection.tsx`, `data-grid-i18n.tsx`, pagination/column-header/filter/visibility/scroll-area/dnd), `cascader/`, `event-calendar/`, `filters/`, `gantt/` (each: entry `<name>.tsx` + `<name>-*.tsx` parts, i18n, types, lib)
  - `components/motion/` — beUI registry (Motion-based animated components). Add via `bunx shadcn@latest add @beui/<name>`. Docs: [beui.dev](https://beui.dev/components/motion). Bundles `motion`, `lenis`, `@paper-design/shaders-react` — no extra installs needed. Multi-file dirs — with `index.tsx` entry: `button/`, `table/`, `availability-scheduler/`, `multi-select/`, `wallet-card/`; parts beside a flat entry: `date-range-picker/`, `swap/`, `crash/` (balloon + tower stages, shared `use-crash-game.ts`), `animated-sidebar/`, `animated-toast-stack/`, `attachment-upload/`, `dropdown-menu/`, `combobox/`, `tooltip/` (positioner, grace area, `use-position`); parts only, no entry of their own: `not-found/`, `casino/` (shared casino chrome — multiplier format/heat colors, recent-rounds strip, sound toggle), `menu/` (shared menu-item highlight + keyboard model for `dropdown-menu`, `context-menu`, `select`, `select-morph`, `agents/prompt-input`). Flat entries include `adaptive-stepper.tsx` (Liquid-eased), `liquid.tsx` (`Liquid`/`LiquidItem`), `breadcrumb.tsx`, `card.tsx`, `color-selector.tsx`, `color-picker.tsx`, `morphing-search-chips.tsx`, and `timeline.tsx` (pointer-drag carousel), `avatar-group.tsx`, `card-dealer.tsx`, `pagination.tsx`, `crash.tsx`, `mines.tsx`, `plinko.tsx`, `slide-game.tsx` (game components — synthesized sound via `lib/game-sounds`/`lib/book-sounds`, shared `AudioContext` via `lib/audio-context`), `before-after-slider.tsx` (drag divider compare), `bookshelf.tsx` (3D books), `dropdown-menu.tsx` (animated compound menu), `qr-code.tsx` (`AnimatedQrCode` canvas, `uqr` peer), `flight-seat-map.tsx` (`FlightSeatMap` cabin seat picker: tilted 3D cabin, sections/prices, multi-passenger, arrow-key grid, summary), `swipe-deck.tsx` (`SwipeDeck` card stack: drag/flick left-right, tilt from grab point, undo, `value`/`onValueChange` via `use-controllable`, pass/undo/like controls, `aria-live`). Most components play a synthesized UI sound from `lib/sounds/<name>` (e.g. `lib/sounds/select`), muted or scaled app-wide by `SoundProvider` from `lib/sound`. Most components with user-visible strings expose `labels` + a sibling `messages.ts` dictionary resolved via `lib/i18n`.
  - `components/agents/` — beUI registry (AI agent / chat components). Add via `bunx shadcn@latest add @beui/<name>`. Docs: [beui.dev/components/agents](https://beui.dev/components/agents). Multi-file dirs: `agent-activity/`, `approval-card/` (each with `index.tsx` entry), `ai-sidebar/` (resource rows, menu actions, marquee label, tree model, messages — entry is flat `ai-sidebar.tsx`), `voice-orb/` (renderer part — entry is flat `voice-orb.tsx`), `loading-states/` (parts only).
  - `components/charts/` — Financial & data visualization charts (bar-chart, bump-chart, candlestick-chart, composition-chart, donut-chart, funnel-chart, heat-calendar, line-chart, liquidity-heatmap, order-book, price-target-fan, returns-calendar, sankey-chart, sparkline, status-bar, treemap, volume-profile, plus shared `xy/` model/scale/axis/tooltip/inspection infra with no public entry). Each chart is a flat entry plus a same-named parts dir (`context`, `plot`, `legend`, `tooltip`, `model`, `messages`); `funnel-chart/` and `liquidity-heatmap/` hold only `model.ts`, `sparkline` is flat only.
  - `components/custom/` — hand-written Kumix-specific composite components (not from any registry).
  - `hooks/` — custom hooks (per-file, `@kumix/ui/hooks/*`): general-purpose (`use-mobile`, `use-media-query`, `use-highlighted-code` — streaming Shiki, `use-file-upload`, `use-copy-to-clipboard`, `use-meta-color`, `use-viewport`, `use-scroll-position`, `use-intersection-observer`, `use-mutation-observer`, `use-body-classes`, `use-hydrated`, `use-is-mac`, `use-slider-input`) plus overlay/popup/input behavior shared by motion + agents (`use-focus-trap` — stack-aware overlay focus trap, `use-listbox` — popup keyboard model, `use-slider` — range-slider model + tick sound, `use-dismiss` — outside press/Escape/focus dismissal via `lib/layers`, `use-modal-scope` — portal scope: inert siblings, scroll lock, `use-hover-capable`, `use-touch-capable`, `use-hover-gesture`, `use-tap-gesture`, `use-row-cursor`, `use-on-open`, `use-status-open`, `use-controllable`, `use-copy`, `use-favicon`).
  - `lib/` — shared utilities used by motion + agents (e.g. `ease.ts`, `tick-sound.ts`, `text-shimmer.ts`, `favicon.ts`, `presence-gate.tsx`, `command-search.ts`, `highlighter.tsx` — lazy Shiki core loader for `use-highlighted-code`, `focusable.ts` — shared `FOCUSABLE_SELECTOR` + tab-cycling helpers, `layers.ts` — open-overlay stack (which layer owns Escape, focus traps above), `scroll-lock.ts`, `merge-refs.ts`, `color.ts` — HSVA/RGBA/hex conversions, `touch.ts` — pointer capture, selection and hover-pointer helpers, `sound.tsx` — `SoundProvider`/`useSound` (app-wide mute + volume), `sounds/` — synthesized UI sound recipes (`engine.ts` + one file per sound, import `lib/sounds/<name>`), `audio-context.ts` — page-wide shared/ref-counted Web Audio context, `game-sounds.ts` — synthesized game tones/gem chimes, `book-sounds.ts` — page-turn sounds, `i18n.tsx` — `LocaleProvider` + `useMessages`/`useLocale`/`formatNumber`: per-component `labels` → provider messages → English defaults; `Intl.NumberFormat` for interpolated numbers). All `lib/*.tsx` are standalone tsdown entries (single shared React context instance).
  - Imports in component source must be **relative** (e.g. `../button`, `../../lib/ease`). **Never use `@/` alias** in committed files.
  - CSS styles (`style.css` and `theme.css`) are hand-written and copied to `dist/` via `build:css`.
  - **Peer deps**: 6 required (`react`, `@kumix/utils`, `@base-ui/react`, `class-variance-authority`, `lucide-react`, `motion`); 23 optional via `peerDependenciesMeta`. When adding a component that needs a new dep, add it to both `devDependencies` and `peerDependencies`, and mark it optional in `peerDependenciesMeta` unless it's universally needed.
- `packages/mcp` (`@kumix/mcp`): Private MCP server for package/component discovery. Ignored by changesets.

## Maintaining the agent skill

Start with [skills/SKILL.md](skills/SKILL.md) when helping consumers use `@kumix/ui`. When a public import, prop, hook, or setup step changes, update the matching guide under [skills/references/](skills/references/) alongside the package README. Verify examples against the package exports; consumers may have an older release installed.

## Export Map (`package.json`)

| Pattern     | Source              | Example import                                                                                                                                                               |
| ----------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `./*`       | `src/components/**` | `@kumix/ui/ui/button`, `@kumix/ui/reui/kanban`, `@kumix/ui/motion/tilt-card`, `@kumix/ui/charts/treemap`, `@kumix/ui/agents/prompt-input`, `@kumix/ui/custom/confirm-dialog` |
| `./hooks/*` | `src/hooks/**`      | `@kumix/ui/hooks/use-mobile`                                                                                                                                                 |
| `./lib/*`   | `src/lib/**`        | `@kumix/ui/lib/ease`, `@kumix/ui/lib/sounds/tick`                                                                                                                            |
| `./css`     | `src/style.css`     | `@kumix/ui/css`                                                                                                                                                              |
| `./theme`   | `src/theme.css`     | `@kumix/ui/theme`                                                                                                                                                            |

`tsdown` entry: `src/hooks/**/*.ts`, `src/lib/**/*.ts`, `src/lib/**/*.tsx`, `src/components/**/*.tsx`. ESM only, deps externalized via `neverBundle`.

## Workflow Rules & Codegen

- **Running CLI Adds**:
  1. Add components inside `packages/ui` with `bunx shadcn@latest add <name>` (shadcn), `@reui/<name>`, or `@beui/<name>` (motion + agents — registries are configured in `components.json`).
  2. Run `node scripts/fix-imports.mjs` inside `packages/ui`. This script:
     - Rewrites `@/lib/utils` → `@kumix/utils`.
     - Rewrites `@/lib/*` → relative paths (e.g. `../../lib/ease`).
     - Rewrites `@/components/ui/*`, `@/components/reui/*`, `@/components/motion/*`, `@/components/agents/*`, `@/components/charts/*` → relative.
     - Rewrites `@/hooks/*` → relative.
     - Prepends `"use client"` when missing.
     - Handles bare same-dir imports (e.g. `"button"` → `"./button"`), skipping real package names that collide (`motion`, `cmdk`, …).
- **Testing**: No test suite for `packages/ui`. Smoke test for `@kumix/mcp` via:

  ```bash
  bun --filter=@kumix/mcp run test
  ```

## Development Commands

```bash
bun install
bun run build               # turbo build
bun run types:check         # turbo typecheck
bun run lint                # root biome check
bun run lint:fix            # fix lint errors
```

## CI/CD & Changesets

- PR pipeline: `build` -> `lint` -> `types:check` -> `test`.
- Releases: Auto-versioned via changesets, published using `./scripts/publish.sh` (skips private packages, idempotent).
- Commits must use conventional commit prefix, e.g. `feat(ui): add input component`.
- Biome rules: 2-space indentation, double quotes, semicolons.

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
