---

name: kumix-ui
description: Builds, fixes, reviews, and composes Kumix product interfaces with @kumix/ui components and hooks. Use for any frontend task involving Shadcn, ReUI, beUI/Motion, beUI AI Agents, Base UI, forms, dialogs, data grids, kanban, filters, calendars, Gantt, trees, animated components, chat/agent UI, or imports from @kumix/ui. Uses package exports directly, prefers ReUI when capabilities overlap, and never installs component source with the Shadcn CLI.
---

# Kumix UI

`@kumix/ui` is the single UI source for Kumix applications. It combines
Shadcn `base-nova`, advanced ReUI components, beUI Motion-based animated
components, beUI AI agent/chat components, shared hooks, lib utilities,
Tailwind v4 styles, and semantic theme tokens in one maintained ESM
package.

Use the consumer's installed `@kumix/ui` version as the runtime source of
truth. Kumix UI tools describe the current central package and are the primary
discovery/API aid, but their latest export may not exist in an older consumer
lockfile. Confirm the consumer version and resolve/typecheck the chosen import;
upgrade deliberately when the required export is newer.

In this repository, use `packages/ui` relative to the repository root. In a consumer project, use the installed `@kumix/ui` package.

Upstream Shadcn, ReUI, and beUI documentation helps with concepts and
discovery, but the installed package API wins for names, paths, props, events,
and variants.

## Non-negotiable rules

1. Import all components and hooks from per-file `@kumix/ui` subpaths. There is
   no root barrel.
2. Never run `shadcn init`, `shadcn add`, `@reui` or `@beui` registry
   installation, presets, overwrite commands, or generated-source updates in a
   consumer app.
3. Never create a local copy of a component or hook that `@kumix/ui` exports.
4. Never import shared UI through `@/components/ui/...`, `@reui/...`,
   `@beui/...`, or the `@kumix/ui` root.
5. `@kumix/ui` uses Base UI / `base-nova`. Use `render`, not Radix `asChild`,
   and preserve Base UI callback/value semantics. (Motion components use
   `motion/react` composition and are not Base UI-based.)
6. If both `reui` and `ui` categories provide the same component, use ReUI by
   default because it has the richer API and variants.
7. Motion (`components/motion/`) components are animated alternatives to their
   `ui` counterparts. Use them when animation is explicitly desired, not as a
   drop-in replacement by default.
8. Agents (`components/agents/`) are beUI AI agent/chat components. Use them
   for chat interfaces, prompt inputs, message rendering, streaming responses,
   tool approvals, code blocks, and other AI/LLM interaction patterns.
9. Only `.tsx` files under `components/` are package entries. `.ts` files
   (`context.ts`, `messages.ts`, `model.ts`, `placement.ts`) are internal —
   never import them. A directory with an `index.tsx` entry (`motion/button`,
   `motion/table`, `motion/multi-select`, `motion/wallet-card`,
   `motion/availability-scheduler`, `agents/agent-activity`,
   `agents/approval-card`) imports at the directory path — never append
   `/index`.
10. Motion components play synthesized sounds **on by default**. Mount
    `<SoundProvider>` from `@kumix/ui/lib/sound` once at the app root (so the
    app has one mute/volume switch); opt out per instance with `sound={false}`.
    Do not add audio assets or peer dependencies for this.

## Category priority

Six component categories plus hooks and shared utilities:

| Category | Source                         | When to use                                                                                                                                                                                                                    |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reui`   | ReUI registry                  | Default for data-heavy/advanced components (kanban, data-grid, gantt, etc.)                                                                                                                                                    |
| `ui`     | shadcn/base-nova               | Default for standard primitives (dialog, button, select, etc.)                                                                                                                                                                 |
| `motion` | beUI registry                  | When animation is the feature (tilt-card, morphing-modal, loader, dock, etc.)                                                                                                                                                  |
| `agents` | beUI registry                  | AI/chat/LLM interaction UI (prompt-input, message, code-block, tool-approval, etc.)                                                                                                                                            |
| `charts` | Financial & data visualization | When rendering financial/data charts (bump-chart, candlestick-chart, donut-chart, dot-histogram, treemap, funnel-chart, order-book, price-target-fan, etc.)                                                                    |
| `custom` | hand-written Kumix components  | Kumix-specific composites (confirm-dialog, global toast)                                                                                                                                                                       |
| `hooks`  | package hooks                  | Behavioral hooks (use-mobile, use-slider, use-row-cursor, use-dismiss, use-controllable, etc.)                                                                                                                                 |
| `lib`    | package lib & utilities        | Shared runtime: `sound` (`SoundProvider`/`useSound`), 48 `sounds/*` recipes, `layers` (overlay stack), `scroll-lock`, `i18n` (`LocaleProvider`), `ease` tokens, `focusable`, `merge-refs`, `touch`, `favicon`, `presence-gate` |

### ReUI priority (exact overlaps)

Exact overlaps currently are:

| Need                            | Preferred import                       | Do not default to                                  |
| ------------------------------- | -------------------------------------- | -------------------------------------------------- |
| Alert/callout/status message    | `@kumix/ui/reui/alert`                 | `@kumix/ui/ui/alert`                               |
| Badge/status label              | `@kumix/ui/reui/badge`                 | `@kumix/ui/ui/badge`                               |
| Standalone code display (Shiki) | `@kumix/ui/reui/code-block/code-block` | `@kumix/ui/agents/code-block` (agent-chat context) |

This rule applies to exact component/function overlap, not similar names.
`AlertDialog` remains `@kumix/ui/ui/alert-dialog`; it is a confirmation dialog,
not an Alert replacement. Use the Shadcn version only when the user explicitly
requests it or package source proves the ReUI version cannot satisfy a concrete
requirement.

Before migrating an existing overlap, inspect every prop and variant. ReUI is
the default for new use, but migration is not always a path-only replacement.
For example, ReUI Badge has richer status/size/radius variants but does not have
the Shadcn-only `ghost` and `link` variants; intentionally map unsupported
values instead of weakening types or preserving an invalid prop.

When searching, do not filter to `ui` first. Search all Kumix categories,
prefer an exact `reui` match, then fall back to `ui`, then `motion`.

### Toast APIs

Pair `Toaster` with `toast` from `@kumix/ui/motion/animated-toast-stack`, or `ToastContainer` with the helpers from `@kumix/ui/custom/toast`. Do not mix pairs: they use separate queues. Set `defaultDuration` on `ToastContainer` or set a duration per toast in milliseconds; `0` disables auto-dismiss.

### Motion overlap note

Some motion components share names with `ui` components (`card`, `checkbox`,
`radio`, `switch`, `select`, `input`, `tabs`, `tooltip`, `popover`,
`context-menu`, `drawer`, `combobox`, `dropdown-menu`, `multi-select`,
`date-range-picker`). These are **not** drop-in replacements —
they have different APIs (controlled/uncontrolled contracts, prop names,
composition patterns). Choose `motion` deliberately when animation is the goal,
and always read source with `kumix-ui_read_component_code` before use.

### Agents (AI/chat) note

Agent components (`components/agents/`) are beUI AI interaction components.
Several share conceptual names with `ui` components (`message`,
`message-scroller`, `code-block`). These are for LLM/agent UI patterns — chat
messages, streaming responses, tool approvals, diff views, code rendering with
Shiki syntax highlighting, citations, image generation display, todo lists, and
agent activity feeds. They use `motion/react` for animations and `shiki` for
code highlighting. Read source before use.

## Import patterns

```tsx
import { Button } from "@kumix/ui/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@kumix/ui/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@kumix/ui/reui/alert";
import { Badge } from "@kumix/ui/reui/badge";
import { Kanban } from "@kumix/ui/reui/kanban";
import { DataGrid } from "@kumix/ui/reui/data-grid/data-grid";
import {
  DataGridTable,
  createDataGridSelectColumn,
} from "@kumix/ui/reui/data-grid/data-grid-table";
import { DataGridPagination } from "@kumix/ui/reui/data-grid/data-grid-pagination";
import { FiltersAdvanced, pruneIncompleteFilterRules } from "@kumix/ui/reui/filters/filters";
import { TiltCard } from "@kumix/ui/motion/tilt-card";
import { Loader } from "@kumix/ui/motion/loader";
import { MorphingModal } from "@kumix/ui/motion/morphing-modal";
import { Treemap } from "@kumix/ui/charts/treemap";
import { PromptInput } from "@kumix/ui/agents/prompt-input";
import { Message } from "@kumix/ui/agents/message";
import { CodeBlock } from "@kumix/ui/agents/code-block";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@kumix/ui/motion/dropdown-menu";
import { ConfirmDialog } from "@kumix/ui/custom/confirm-dialog";
import { useIsMobile } from "@kumix/ui/hooks/use-mobile";
import { useSlider } from "@kumix/ui/hooks/use-slider";
import { EASE_OUT, SPRING_PRESS } from "@kumix/ui/lib/ease";
import { SoundProvider } from "@kumix/ui/lib/sound";
```

Path mapping mirrors source:

| Source                                           | Import                                                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/components/ui/button.tsx`                   | `@kumix/ui/ui/button`                                                                             |
| `src/components/reui/kanban.tsx`                 | `@kumix/ui/reui/kanban`                                                                           |
| `src/components/reui/data-grid/data-grid.tsx`    | `@kumix/ui/reui/data-grid/data-grid`                                                              |
| `src/components/motion/tilt-card.tsx`            | `@kumix/ui/motion/tilt-card`                                                                      |
| `src/components/motion/button/base.tsx`          | `@kumix/ui/motion/button/base`                                                                    |
| `src/components/motion/button/index.tsx`         | `@kumix/ui/motion/button` (dir entry, no `/index`)                                                |
| `src/components/motion/table/index.tsx`          | `@kumix/ui/motion/table`                                                                          |
| `src/components/charts/treemap.tsx`              | `@kumix/ui/charts/treemap`                                                                        |
| `src/components/agents/prompt-input.tsx`         | `@kumix/ui/agents/prompt-input`                                                                   |
| `src/components/agents/agent-activity/index.tsx` | `@kumix/ui/agents/agent-activity`                                                                 |
| `src/components/agents/ai-sidebar/messages.ts`   | _(internal `.ts` — not importable; `aiSidebarMessages` comes from `@kumix/ui/agents/ai-sidebar`)_ |
| `src/components/custom/confirm-dialog.tsx`       | `@kumix/ui/custom/confirm-dialog`                                                                 |
| `src/hooks/use-mobile.ts`                        | `@kumix/ui/hooks/use-mobile`                                                                      |
| `src/lib/ease.ts`                                | `@kumix/ui/lib/ease`                                                                              |

Do not guess nested paths. Resolve them with the tools.

## Required workflow

1. Inspect the consumer's `package.json` and existing UI patterns.
2. Read the installed `@kumix/ui` version from the consumer manifest/lockfile,
   then call `kumix-ui_get_package_info` when package context is needed.
3. Call `kumix-ui_find_component` without a category filter when selecting a
   component. If both `ui` and `reui` match, pick `reui`. If `motion` matches,
   confirm the user wants animation before choosing it. If `agents` matches,
   use it for AI/chat/LLM UI.
4. Use the exact returned `importPath`, then ensure that path resolves against
   the consumer's installed version.
5. Call `kumix-ui_read_component_code` before using unfamiliar props,
   variants, controlled state, event callbacks, or composition. This is
   **mandatory** for motion components — their APIs differ significantly from
   their `ui`/`reui` namesakes.
6. Call `kumix-ui_get_usage_example` when composition remains unclear.
7. If ReUI MCP tools are connected, use `search` or `compose_page`, then
   `get_component` and `get_examples` for advanced discovery. Ignore every
   install command and confirm all selected primitives through Kumix UI tools.
   If ReUI MCP is unavailable, continue with Kumix UI tools and package source;
   never block implementation or fall back to the Shadcn CLI.
8. Adapt with real typed data and semantic tokens. Do not duplicate package
   internals or redesign an existing advanced component.
9. Typecheck, lint, and run the relevant UI audit. An unresolved subpath or
   missing export means the consumer version is too old or the path is wrong;
   do not bypass it with a local duplicate.

If no Kumix export exists, do not bypass the package boundary. Compose from
available exports or report that the central `@kumix/ui` package must publish
the component first.

## Package setup

Only when dependencies are missing, use the package manager already selected
by the repository. Do not introduce a second lockfile:

```bash
bun add @kumix/ui @kumix/utils      # Bun
pnpm add @kumix/ui @kumix/utils     # pnpm
npm install @kumix/ui @kumix/utils # npm
yarn add @kumix/ui @kumix/utils     # Yarn
```

Install only the peers needed by imported features. Check the current list with
`kumix-ui_get_package_info`; do not guess versions. See
[references/setup.md](./references/setup.md).

Load styles once in the application's global Tailwind v4 stylesheet:

```css
@import "@kumix/ui/theme";
@import "@kumix/ui/css";
@source "../node_modules/@kumix/ui/dist";
```

Adjust only the relative `@source` path for the monorepo layout. Dark mode uses
the `.dark` class.

## Base UI rules

- Compose custom elements with `render={<Component />}`. Never emit `asChild`.
- Treat selection values as nullable when package types allow it; guard before
  committing strict domain state.
- Preserve the second callback details argument when wrapping `onOpenChange` or
  related Base UI callbacks.
- Content wrappers for Dialog, Sheet, Drawer, Popover, Select, Combobox, Menu,
  and Tooltip already own their portal/overlay/positioner structure.
- Collection labels/items belong inside their group components.
- Dialog, Sheet, Drawer, AlertDialog, and CommandDialog require accessible
  titles; use `sr-only` when visually hidden.

## Forms

- Use `FieldGroup` + `Field`; `Field` is layout/accessibility, not form state.
- Use `FieldLabel htmlFor` with a matching control `id`. `FieldTitle` is not a
  semantic label.
- Put related choices in `FieldSet` + `FieldLegend`.
- Set `data-invalid` on `Field`, `aria-invalid` on the control, and render
  `FieldError` from validation messages.
- Use React Hook Form `Controller` when the application uses RHF; do not invent
  old `FormField` wrappers.
- Use `InputGroupInput`/`InputGroupTextarea` inside `InputGroup`.
- Explicitly use `type="button"` for non-submit custom buttons in forms.

## Composition and styling

- Prefer packaged components over custom markup: ReUI DataGrid over a hand-made
  data table, `Empty` over an ad hoc empty state, `Separator` over a border div,
  and ReUI Alert/Badge over custom status elements.
- Use documented variants before Tailwind overrides.
- Use semantic tokens (`bg-background`, `text-muted-foreground`, `bg-success`,
  `text-warning`, `border-border`), not raw palette colors.
- Use flex/grid `gap-*`, `size-*` for equal dimensions, and `cn()` from
  `@kumix/utils` for conditional classes.
- Do not add manual dark colors, overlay z-indexes, or ornamental UI.
- Use `lucide-react`. Icons in Buttons use `data-icon="inline-start"` or
  `data-icon="inline-end"`; icon-only controls need an accessible label.

## Inventory and contracts

- [references/components.md](./references/components.md): component inventory
  snapshot, nested import paths, and selection guidance.
- [references/hooks.md](./references/hooks.md): hook inventory snapshot,
  imports, return shapes, and important behavior.
- [references/patterns.md](./references/patterns.md): advanced API contracts for
  DataGrid (v9), Kanban, Filters, dates, Event Calendar, Gantt, Tree, overlays,
  forms, Motion components, and AI Agent components.
- [references/setup.md](./references/setup.md): package, styles, and feature peer
  dependencies.
