# Kumix UI

Monorepo for Kumix React UI packages. Publishable package: **`@kumix/ui`**.

Sources:

- **shadcn/ui** (Base UI, base-nova) → `packages/ui/src/components/ui` — [ui.shadcn.com](https://ui.shadcn.com/)
- **ReUI** → `packages/ui/src/components/reui` — [reui.io](https://reui.io/)
- **beUI** (Motion-based animated components) → `packages/ui/src/components/motion` — [beui.dev](https://beui.dev/components/motion)
- **beUI** (AI agent / chat components) → `packages/ui/src/components/agents` — [beui.dev](https://beui.dev/components/agents)
- **Charts** (financial & data visualization) → `packages/ui/src/components/charts`
- **Custom** (hand-written Kumix-specific components) → `packages/ui/src/components/custom`

Previews and component examples: use the upstream docs (links in [`packages/ui/README.md`](./packages/ui/README.md)).

## Packages

| Path           | Package      | Published    |
| -------------- | ------------ | ------------ |
| `packages/ui`  | `@kumix/ui`  | yes          |
| `packages/mcp` | `@kumix/mcp` | no (private) |

## Install (consumers)

```bash
bun add @kumix/ui @kumix/utils
```

```tsx
import { Button } from "@kumix/ui/ui/button";
import { Kanban } from "@kumix/ui/reui/kanban";
import { DataGrid } from "@kumix/ui/reui/data-grid/data-grid";
import { MultiSelect } from "@kumix/ui/motion/multi-select";
import { TiltCard } from "@kumix/ui/motion/tilt-card";
import { PromptInput } from "@kumix/ui/agents/prompt-input";
import { useIsMobile } from "@kumix/ui/hooks/use-mobile";
import "@kumix/ui/css";
import "@kumix/ui/theme";
```

See [packages/ui/README.md](./packages/ui/README.md) for full import map, peers, and component lists.

## Development

Use **Bun** only (`packageManager: bun@1.4.5`). Engines: Node `>=24`, Bun `>=1.4.0`.

```bash
bun install
bun run build
bun run lint
bun run types:check
```

Filter:

```bash
bun run build --filter=@kumix/ui
bun run types:check --filter=@kumix/ui
```

After `shadcn` / `@reui` / `@beui` CLI adds (from `packages/ui`):

```bash
node scripts/fix-imports.mjs
```

CI (PR / release): **build → lint → types:check → test**. `bun run test` runs the MCP smoke test.

## Agent skill

The [Kumix UI skill](skills/SKILL.md) helps coding agents choose components, resolve per-file imports, and compose interfaces with the installed version of `@kumix/ui`. Its [references](skills/references/) cover setup, components, hooks, and usage patterns. It is documentation, not a runtime dependency.

## Layout

```
packages/ui/src/
  components/ui/       # shadcn
  components/reui/     # reui (data-grid w/ spreadsheet cell selection & i18n, event-calendar, gantt, code-block, …)
  components/motion/   # beui (tilt-card, morphing-modal, morphing-tabs, breadcrumb, card, color-selector, color-picker, morphing-search-chips, loader, shader-background, file-tree, multi-select, adaptive-stepper, liquid, timeline, avatar-group, card-dealer, pagination, crash, mines, plinko, slide-game, before-after-slider, bookshelf, dropdown-menu, flight-seat-map, swipe-deck, casino/*, not-found/*, date-range-picker/*, animated-sidebar/*, attachment-upload/*, menu/*, tooltip/*, …)
  components/agents/   # beui AI agents (prompt-input, message-scroller, todo-list, code-block, ai-sidebar, context-meter, voice-note, …)
  components/charts/   # charts (bar, bump, candlestick, composition, donut, funnel, heatmap, line, order-book, price-target-fan, sankey, sparkline, …)
  components/custom/   # hand-written (confirm-dialog, toast, …)
  hooks/               # hooks (use-mobile, use-media-query, use-highlighted-code, use-focus-trap, use-listbox, use-slider, …)
  lib/                 # shared utils (ease, tick-sound, text-shimmer, favicon, presence-gate, touch, command-search, highlighter, layers, scroll-lock, color, i18n, sounds/*, sound.tsx)
  style.css · theme.css
```

## License

MIT License — see [LICENSE](./LICENSE) for details.

By contributing to Kumix UI, you agree that your contributions will be licensed under the MIT License.
