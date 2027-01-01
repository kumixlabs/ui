# @kumix/ui

React UI kit for Kumix products. Built on **Base UI**, **Tailwind CSS**, **class-variance-authority**, and **Motion**. Ships as ESM with per-file exports (no barrel).

## Sources

| Path                              | Origin                                                                                                                                                                                                                                                                                                                             | Docs / previews                                                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `src/components/ui/*`             | [shadcn/ui](https://ui.shadcn.com/) (base-nova style)                                                                                                                                                                                                                                                                              | [ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components)          |
| `src/components/reui/*`           | [ReUI](https://reui.io/) registry (`@reui/*`)                                                                                                                                                                                                                                                                                      | [reui.io/docs](https://reui.io/docs) · [components](https://reui.io/components) |
| `src/components/motion/*`         | [beUI](https://beui.dev/) registry (`@beui/*`, Motion-based)                                                                                                                                                                                                                                                                       | [beui.dev/components/motion](https://beui.dev/components/motion)                |
| `src/components/agents/*`         | [beUI](https://beui.dev/) AI agent components (`@beui/*`)                                                                                                                                                                                                                                                                          | [beui.dev/components/agents](https://beui.dev/components/agents)                |
| `src/components/charts/*`         | Financial & data visualization charts                                                                                                                                                                                                                                                                                              | —                                                                               |
| `src/components/custom/*`         | Hand-written Kumix-specific components                                                                                                                                                                                                                                                                                             | —                                                                               |
| `src/hooks/*`                     | General-purpose hooks (`use-mobile`, `use-media-query`, `use-highlighted-code`, ReUI `use-file-upload`, …)                                                                                                                                                                                                                         | —                                                                               |
| `src/lib/*`                       | Shared utilities (`ease`, `tick-sound`, `text-shimmer`, `favicon`, `presence-gate`, `touch`, `command-search`, `highlighter`, `focusable`, `layers`, `scroll-lock`, `merge-refs`, `color`, `audio-context`, `game-sounds`, `book-sounds`, `sound`, `sounds/*`) + `i18n` (locale provider/messages for all translatable components) | —                                                                               |
| `src/style.css` · `src/theme.css` | Tailwind entry + design tokens                                                                                                                                                                                                                                                                                                     | —                                                                               |

For **previews, props, and usage examples** of each component, use the upstream docs:

- shadcn: https://ui.shadcn.com/docs/components/`<name>`
- ReUI: https://reui.io/docs/components/base/`<name>` (or browse https://reui.io/components)
- beUI motion: https://beui.dev/components/motion/`<name>`
- beUI agents: https://beui.dev/components/agents/`<name>`

This package is a maintained distribution: imports rewritten for monorepo (`@kumix/utils`, relative paths), published via npm. See Install for peer dependencies.

## Install

```bash
bun add @kumix/ui @kumix/utils
```

Install peers (see `package.json` → `peerDependencies`). Six peers are **always required**: `react`, `@kumix/utils`, `@base-ui/react`, `class-variance-authority`, `lucide-react`, `motion`. The remaining 23 are **optional** via `peerDependenciesMeta` — install only what your imported components need.

```bash
bun add @base-ui/react class-variance-authority lucide-react motion react @kumix/utils
```

**Feature peers** (optional — needed at runtime only if you import those components):

| Peer                                                       | Used by                                                                                  |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `next-themes`                                              | `use-meta-color`, `motion/theme-toggle`                                                  |
| `@shadcn/react`                                            | `message-scroller`, `questionnaire`                                                      |
| `@tanstack/react-table` (v9)                               | Data Grid                                                                                |
| `@tanstack/react-virtual`                                  | Virtualized Cascader, Motion Table, Command Palette, Infinite Masonry                    |
| `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` | Kanban, Sortable                                                                         |
| `date-fns` · `@date-fns/tz`                                | calendar, event-calendar, gantt, date-selector                                           |
| `recharts`                                                 | chart                                                                                    |
| `cmdk`                                                     | command                                                                                  |
| `embla-carousel-react`                                     | carousel                                                                                 |
| `input-otp`                                                | input-otp                                                                                |
| `react-day-picker`                                         | calendar                                                                                 |
| `react-phone-number-input`                                 | phone-input                                                                              |
| `react-resizable-panels`                                   | resizable                                                                                |
| `@headless-tree/core`                                      | tree                                                                                     |
| `shiki`                                                    | `agents/code-block`, `reui/code-block/code-block`, `ui/code-block` via `lib/highlighter` |
| `@floating-ui/dom`                                         | `motion/tooltip`                                                                         |
| `uqr`                                                      | `motion/qr-code`                                                                         |

## Import paths

Per-file exports (no root barrel):

```ts
// shadcn (ui)
import { Button } from "@kumix/ui/ui/button";
import { Dialog, DialogContent } from "@kumix/ui/ui/dialog";

// reui
import { Kanban } from "@kumix/ui/reui/kanban";
import { DataGrid } from "@kumix/ui/reui/data-grid/data-grid";

// beUI (motion)
import { TiltCard } from "@kumix/ui/motion/tilt-card";
import { MorphingModal } from "@kumix/ui/motion/morphing-modal";

// charts
import { Treemap } from "@kumix/ui/charts/treemap";

// beUI (agents)
import { PromptInput } from "@kumix/ui/agents/prompt-input";

// custom
import { ConfirmDialog } from "@kumix/ui/custom/confirm-dialog";

// hooks
import { useIsMobile } from "@kumix/ui/hooks/use-mobile";
import { useFocusTrap } from "@kumix/ui/hooks/use-focus-trap";
import { useFileUpload } from "@kumix/ui/hooks/use-file-upload";

// lib (shared utilities)
import { ease } from "@kumix/ui/lib/ease";
// sounds (synthesized, one recipe per file) + app-wide mute/volume
import { selectSound } from "@kumix/ui/lib/sounds/select";
import { SoundProvider } from "@kumix/ui/lib/sound";

// styles (Tailwind v4)
import "@kumix/ui/css";
import "@kumix/ui/theme";
```

Mapped from source:

| Source                                         | Import                               |
| ---------------------------------------------- | ------------------------------------ |
| `src/components/ui/button.tsx`                 | `@kumix/ui/ui/button`                |
| `src/components/reui/kanban.tsx`               | `@kumix/ui/reui/kanban`              |
| `src/components/reui/data-grid/data-grid.tsx`  | `@kumix/ui/reui/data-grid/data-grid` |
| `src/components/motion/tilt-card.tsx`          | `@kumix/ui/motion/tilt-card`         |
| `src/components/motion/morphing-modal.tsx`     | `@kumix/ui/motion/morphing-modal`    |
| `src/components/charts/treemap.tsx`            | `@kumix/ui/charts/treemap`           |
| `src/components/agents/prompt-input.tsx`       | `@kumix/ui/agents/prompt-input`      |
| `src/components/custom/confirm-dialog.tsx`     | `@kumix/ui/custom/confirm-dialog`    |
| `src/components/motion/multi-select/index.tsx` | `@kumix/ui/motion/multi-select`      |
| `src/lib/sounds/tick.ts`                       | `@kumix/ui/lib/sounds/tick`          |
| `src/hooks/use-mobile.ts`                      | `@kumix/ui/hooks/use-mobile`         |
| `src/lib/ease.ts`                              | `@kumix/ui/lib/ease`                 |
| `src/style.css`                                | `@kumix/ui/css`                      |
| `src/theme.css`                                | `@kumix/ui/theme`                    |

Only `.tsx` files under `components/` are package entries. `.ts` parts (`context.ts`, `model.ts`, `messages.ts`, …) are bundled into their entry and not importable.

## Components

### shadcn (`components/ui`)

Base UI / shadcn base-nova. Preview: [ui.shadcn.com](https://ui.shadcn.com/docs/components).

`accordion` · `alert` · `alert-dialog` · `aspect-ratio` · `attachment` · `avatar` · `badge` · `breadcrumb` · `bubble` · `button` · `button-group` · `calendar` · `card` · `carousel` · `chart` · `checkbox` · `code-block` · `collapsible` · `combobox` · `command` · `context-menu` · `dialog` · `direction` · `drawer` · `dropdown-menu` · `empty` · `field` · `hover-card` · `input` · `input-group` · `input-otp` · `item` · `kbd` · `label` · `marker` · `menubar` · `message` · `message-scroller` · `native-select` · `navigation-menu` · `pagination` · `popover` · `progress` · `questionnaire` · `radio-group` · `resizable` · `scroll-area` · `select` · `separator` · `sheet` · `sidebar` · `skeleton` · `slider` · `spinner` · `switch` · `table` · `tabs` · `textarea` · `toggle` · `toggle-group` · `toast` · `tooltip` · `trace`

### ReUI (`components/reui`)

Extended patterns. Preview: [reui.io](https://reui.io/docs).

| Module                                                                                                                                                                                                                           | Notes                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `alert` · `badge`                                                                                                                                                                                                                | Extended variants (info/success/warning/…)                                        |
| `autocomplete`                                                                                                                                                                                                                   | Base UI autocomplete                                                              |
| `cascader/*`                                                                                                                                                                                                                     | Multi-column cascading select, i18n, async                                        |
| `data-grid/*`                                                                                                                                                                                                                    | Column headers, resize handles, scrolling, pagination, quick-create rows and i18n |
| `date-selector`                                                                                                                                                                                                                  | Day / month / quarter / range                                                     |
| `event-calendar/*`                                                                                                                                                                                                               | Month, week, day, agenda, resource                                                |
| `filters/*`                                                                                                                                                                                                                      | Filter chips, nested groups, drag reordering, custom field editors                |
| `code-block/*`                                                                                                                                                                                                                   | Shiki highlighting, ANSI, collapsible sections, Markdown helpers                  |
| `frame`                                                                                                                                                                                                                          | Nested panel layout                                                               |
| `gantt/*`                                                                                                                                                                                                                        | Day–year scales, resources, DnD                                                   |
| `icon-stack` · `icon-tile` · `kanban` · `number-field` · `phone-input` · `rating` · `scrollspy` · `signature-pad` · `sortable` · `stepper` · `time-picker` · `timeline` · `tree` · `color-picker` · `emoji-picker` · `file-type` | —                                                                                 |

`@kumix/ui/reui/code-block/code-block` also exports `markdownCodeProps` and `markdownFences` for rendering Markdown code blocks.

- Import `createDataGridSelectColumn` from `@kumix/ui/reui/data-grid/data-grid-table`. Use `createDataGridSelectColumn({ size: 32, pinned: "left" })` with `tableLayout={{ columnsPinnable: true }}`. Pinning defaults to off. Explicit TanStack `initialState.columnPinning` or `state.columnPinning` takes precedence. Give the grid an `aria-label` or `aria-labelledby`.
- Import `FiltersAdvanced` and `pruneIncompleteFilterRules` from `@kumix/ui/reui/filters/filters`. Control the popover with `open` and `onOpenChange`. Fields with `type: "date"` supply operators, not a date picker. Provide an `editor`. Pruning removes rules without operators and empty groups. Check values with `collectFilterIssues` before submission.
- Inside `Kanban`, read the dragged ID with `useKanbanActiveId()` and detect overlay copies with `useKanbanIsOverlay()`. Both come from `@kumix/ui/reui/kanban`.
- Localize `PhoneInput` with `searchPlaceholder` and `emptyLabel`. Pass `labels` (`SignaturePadLabels`) to `SignaturePad` for controls and image previews. Set `clearResetsHistory` to discard undo and redo history on clear.

#### Upgrading from 0.10.x

The following ReUI modules no longer ship. Check imports before upgrading.

- Under `@kumix/ui/reui/data-grid/`, remove imports of `data-grid-cell-selection`, `data-grid-column-filter`, `data-grid-column-visibility`, `data-grid-table-dnd`, `data-grid-table-dnd-rows` and `data-grid-table-virtual`. Use `DataGridTable` from `@kumix/ui/reui/data-grid/data-grid-table` for standard rows. It does not replace spreadsheet editing, filter and visibility controls, drag reordering or virtualization. Migrate those features separately before upgrading.
- Replace `@kumix/ui/reui/filters/filters-date` with a custom `field.editor` for date input. Handle parsing and formatting in your app.

### beUI (`components/motion`)

Import each control from `@kumix/ui/motion/<module>`:

| Module            | Export           | Use                                                          |
| ----------------- | ---------------- | ------------------------------------------------------------ |
| `back-to-top`     | `BackToTop`      | Return to the top after scrolling past a threshold.          |
| `arc-dock`        | `ArcDock`        | Navigate four destinations and open three quick actions.     |
| `clap-button`     | `ClapButton`     | Count applause and limit claps with `maxClaps`.              |
| `password-reveal` | `PasswordReveal` | Toggle password visibility without changing the field value. |
| `particle-morph`  | `ParticleMorph`  | Animate dots between text or icon shapes with `shape`.       |
| `pin-button`      | `PinButton`      | Toggle a pinned state and listen with `onPinnedChange`.      |
| `resend-button`   | `ResendButton`   | Send a code with `onResend` and show a cooldown in seconds.  |
| `split-flap`      | `SplitFlap`      | Display `value` on a flip board with a fixed `length`.       |
| `volvelle`        | `Volvelle`       | Show a rotary menu and handle choices with `onChoose`.       |
| `task-check`      | `TaskCheck`      | Mark a task complete and listen with `onCheckedChange`.      |

Animated components built with [Motion](https://motion.dev). Preview: [beui.dev](https://beui.dev/components/motion). `motion` is a required peer. Install `lenis` or `@paper-design/shaders-react` when an imported component needs it.

`action-swap` (4 variants: base, blur, cascade, roll) · `adaptive-stepper` (+ `Liquid` easing backdrop) · `add-to-cart` (pill that flips through item faces, then confirms) · `alert` · `animated-badge` · `animated-number` · `animated-sidebar` + `animated-sidebar/*` (menu buttons, mobile sidebar) · `animated-toast-stack` (controlled stack or app-wide `Toaster` + `toast`) · `arc-picker` · `aspect-ratio` · `attachment-upload` + `attachment-upload/*` (rows, thumbnails, preview dialog) · `avatar-group` (stack + overflow count, initials fallback) · `card-dealer` (deck→hand→pile drag card zones) · `crash` (multiplier climb game; balloon + tower stage designs via `crash/` — shared `use-crash-game` clock/easing model, exported `crashPoint`/`growth`/`milestone` helpers; casino chrome shared via `casino/game-parts`) · `availability-scheduler/*` (copy-menu, day-row, time-select) · `before-after-slider` (drag divider comparing `before`/`after`, optional auto sweep on first view) · `bloom-menu` · `bookmark-button` · `bookshelf` (3D book spines; pull a book out, open cover; `BookshelfBook` items, page sounds via `lib/book-sounds`) · `bottom-sheet` · `bounce-sidebar` · `bouncy-accordion` · `breadcrumb` · `button/*` (base, magnetic, metallic, stateful, `ButtonLink`) · `card` (animated `Card`/`CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter` with variants and drag) · `card-folder` · `center-morph-modal` · `checkbox` · `chromatic-text-reveal` · `click-burst` · `collapsible` · `color-picker` (full HSVA/RGBA/Hex picker with area, hue/alpha sliders, eyedropper, swatches) · `color-selector` · `combobox` + `combobox/*` (trigger, list, content, context, listbox-panel, active-option/filter hooks) · `command-palette` · `confetti` · `context-menu` · `copy-button` · `cylinder-carousel` · `date-range-picker/*` · `delete-button` (confirm-to-delete with async spinner) · `digit-swap` · `dock` · `download-button` · `drawer` · `dropdown-menu` + `dropdown-menu/*` (animated compound menu — Trigger/Content/Item, checkbox + radio items, submenus; portal positioning, keyboard model via `hooks/use-listbox`; shares `menu/` parts with context-menu, both selects and `agents/prompt-input`) · `dynamic-island` · `expandable-action-bar` · `expandable-control` · `expandable-tabs` · `expanding-arrow-button` · `feedback-widget` · `file-tree` · `file-upload` · `flight-seat-map` (tilted 3D cabin from `layout`; per-row sections price seats as `standard`/`extra-legroom`/`premium`; `passengers` switcher picks one seat each, controlled via `value`/`onChange`; arrow-key grid, legend, running total; `labels` via `flightSeatMapMessages`) · `follow-button` · `hold-action-button` · `infinite-masonry` · `input` (`reserveErrorLine` reserves one validation line) · `knockout-bracket` · `knockout-wheel` · `like-button` · `liquid` (gooey SVG backdrop: `Liquid`, `LiquidItem`) · `liquid-action-menu` (animated action pills driven by `items`) · `loader` · `lock-toggle` · `magnetic` · `mines` (gem/mine grid with cash-out; exported `minesMultiplier`/`formatMultiplier`, pentatonic gem chimes via `lib/game-sounds`) · `marquee` · `message-status` · `morphing-lightbox` · `morphing-modal` · `morphing-search` · `morphing-search-chips` (search bar with animated chip filters and recent history) · `morphing-tabs` · `mute-toggle` · `multi-select/*` (composable: trigger, list, content, context — entry `multi-select`) · `not-found/*` (glitch, magnetic, spotlight, stacked, terminal) · `notification-bell` · `notification-stack` · `number-ticker` · `otp-input` · `overflow-actions` · `parallax` · `particle-morph` · `pagination` (page window + ellipses, controlled/uncontrolled, `paginationRange` helper) · `plinko` (ball drop through pegs; `plinkoSlots(rows)` slot generator, `onLand` callback) · `poll-vote` · `popover` · `popover-morph` · `popover-position` (internal `.ts` placement helper — not a package entry) · `prediction-market` · `prediction-market-card` · `preview-rail` · `project-folder` · `pull-to-refresh` · `qr-code` (canvas QR builds in as a swarm of pieces, ripple, scan sweep or smoke; `uqr` peer) · `radio` · `range-slider` (6 variants) · `reaction-picker` · `refresh-button` · `scroll-progress` · `scroll-reveal` · `scroll-to` · `select` · `select-morph` · `send-button` · `shader-background` · `share-button` · `shared-layout-bg` · `signup-form` · `slide-action-button` · `slide-game` (casino slide-under game; `slideResult(random, houseEdge)` payout helper) · `smooth-scroll` · `sortable-list` · `sortable-stack` · `split-flap` · `star-rating` · `status-icon` · `swap/*` · `swipe-deck` (card stack: drag or flick top card left/right with tilt from grab point, rubber-banded vertical drag, stack behind leans forward; pass/undo/like controls, controlled `value` of `{ id, direction }` decisions, `aria-live` announcements; `labels` via `swipeDeckMessages`) · `swipeable-list` · `switch` · `table/*` (virtualized, editable, async) · `tabs` · `text-cascade` · `text-morph` · `text-reveal` · `text-scramble` · `text-shimmer` · `theme-toggle` · `tilt-card` · `timeline` (pointer-drag carousel with flick-glide spring focus, optional year/ruler/cables layers) · `tooltip` (controlled + uncontrolled; `followCursor`; `TooltipProvider` context; arrow support; `@floating-ui/dom` positioning with grace area; `anchorRef`/`anchorPoint` for chart integration) · `tooltip-surface` (shared animated surface) · `upvote-button` · `volvelle` · `wallet-card/*` · `wave-reveal` · `wheel-picker`

### beUI — AI Agents (`components/agents`)

AI agent / chat UI components from [beUI](https://beui.dev). Preview: [beui.dev/components/agents](https://beui.dev/components/agents).

`agent-code` · `agent-disclosure` · `agent-activity/*` (activity-row; import `@kumix/ui/agents/agent-activity`) · `ai-sidebar` + `ai-sidebar/*` (resource rows, menu actions, marquee label, tree model) · `approval-card/*` (import `@kumix/ui/agents/approval-card`) · `chat-app` · `citations` · `clip-resize-frame` (animated resize clip around streaming frames) · `code-block` · `context-meter` (context-window usage pill with a ring) · `file-diff` · `icon-swap` (status icon crossfade) · `image-generation` · `loading-states/*` (agent-progress, reasoning-text, thinking-shimmer) · `message` · `message-bubble` · `message-context` · `message-scroller` · `prompt-input` · `streaming-response` · `todo-list` · `tool-approval` · `tool-result` · `voice-note` (mic button that opens into a recording bar) · `voice-orb` + `voice-orb/*` (renderer)

### Charts (`components/charts`)

`DotHistogram` from `@kumix/ui/charts/dot-histogram` renders one dot per dated value in `data`. It also exports the `DotHistogramPoint` and `DotHistogramRange` types.

`bar-chart/*` (grouped/stacked, vertical/horizontal) · `bump-chart/*` · `dot-histogram` · `candlestick-chart/*` · `composition-chart/*` · `donut-chart/*` · `funnel-chart/*` · `heat-calendar/*` · `line-chart/*` (line/area variants, curve options) · `liquidity-heatmap/*` · `order-book/*` · `price-target-fan/*` · `returns-calendar/*` · `sankey-chart/*` (flow diagram) · `sparkline` (inline mini-trend) · `status-bar/*` · `treemap/*` · `xy/*` (shared model/scale/axis/tooltip/inspection infra — no public entry, consumed by the xy-based charts) · `volume-profile/*`

### Custom (`components/custom`)

Hand-written Kumix-specific composite components (not from any registry).

`confirm-dialog` — `ConfirmDialog` (destructive alert dialog with loading state) + `ConfirmSignOut` (centered sign-out variant).

`toast` — Mount `ToastContainer` once, then call `showToast`, `toastSuccess`, `toastError`, `toastInfo`, or `toastLoading` from `@kumix/ui/custom/toast`. `defaultDuration` is in milliseconds; an explicit `duration: 0` keeps a toast open.

For the beUI API, mount `<Toaster />` and call `toast.success("Saved")`, both from `@kumix/ui/motion/animated-toast-stack`. Its queue is separate from `ToastContainer`. For a controlled stack, pass `toasts` and `onDismiss` to `AnimatedToastStack`. The renderer now owns countdowns and pauses them while the stack is being read or the tab is hidden; `useAnimatedToastStack` no longer returns `pause` or `resume`.

`code-block` (lives in `ui/`, i.e. `@kumix/ui/ui/code-block`) — Copy button, line numbers (`lineNumbers`, `startLine`), wrap mode, `variant` (`default`/`destructive`), `size` (`default`/`sm`). Pair with `use-highlighted-code` for streaming Shiki syntax highlighting.

`trace` (lives in `ui/`, i.e. `@kumix/ui/ui/trace`) — Collapsible trace lines for agent runs / stack traces: `Trace`, `TraceLine` (status `running`/`error`/`pending`), `TraceIcon`, `TraceTitle`, `TraceDescription`, `TraceCollapsible` (+ `Trigger`/`Content`).

### Hooks (`hooks`)

`useCopyToClipboard` accepts `onError` and returns `isError`. With `timeout: 0`, the latest result persists until the next clipboard result. Empty input returns `false` without changing that state.

Import from `@kumix/ui/hooks/<name>`.

`use-body-classes` · `use-controllable` · `use-copy` · `use-copy-to-clipboard` · `use-dismiss` · `use-favicon` · `use-file-upload` · `use-focus-trap` · `use-highlighted-code` · `use-hover-capable` · `use-hover-gesture` · `use-hydrated` (`useHydrated`, `useHydratedReducedMotion`) · `use-intersection-observer` · `use-is-mac` · `use-listbox` · `use-media-query` · `use-meta-color` · `use-mobile` · `use-modal-scope` · `use-mutation-observer` · `use-on-open` · `use-row-cursor` · `use-scroll-position` · `use-slider` · `use-slider-input` · `use-status-open` · `use-tap-gesture` · `use-touch-capable` · `use-viewport`

General-purpose hooks plus the overlay/popup/input behavior hooks shared by motion + agents components.

- `useIsMobile` (`use-mobile`) — fixed `768px` breakpoint; used by `sidebar` / `date-selector`. First paint may be `false` until mount.
- `useMediaQuery` — arbitrary query string; SSR-safe via `useSyncExternalStore` (server snapshot `false`).
- `useHighlightedCode` — streaming Shiki syntax highlight: tokenizes only new lines as code streams, re-tokenizes the tail each render. Pair with `ui/code-block`.
- `useControllable` — controlled while `value` is defined, internal state otherwise.
- `useCopy` — copied flag with a timed reset, for copy buttons.
- `useDismiss` — outside press / Escape / focus dismissal, resolved through the open-layer stack in `lib/layers`; `"pass-through"` (native light-dismiss) or `"consume"` behavior for the dismissing tap.
- `useFavicon` — resolves the site favicon and drops it once known unusable.
- `useFocusTrap` — stack-aware focus trap for overlays rendered in place (drawer, bottom-sheet): moves focus in on open, Tab cycles inside, Escape closes, focus returns on close. Innermost trap wins when stacked.
- `useHoverCapable` — true only on devices with a true hover pointer (mouse / trackpad); used by beUI tilt-card.
- `useTouchCapable` — true on devices that can be touched.
- `useHoverGesture` · `useTapGesture` — pointer gesture classification (hovering vs pressing, tap vs drag) for touch-safe interactions.
- `useListbox` — popup listbox keyboard model: arrows/Home/End over enabled rows, 500ms typeahead, DOM focus follows the active option. Used by `motion/select`, `motion/select-morph` and `motion/dropdown-menu`.
- `useModalScope` — a portal root keeps siblings inert and page scroll locked until its open state ends.
- `useOnOpen` — runs `start` during the render in which `open` becomes true.
- `useRowCursor` — keyboard/pointer cursor over rows, tracked by id.
- `useSlider` — shared slider model (min/max/step snapping, pointer capture, tick sound); used by beUI range-sliders.
- `useStatusOpen` — open state for a disclosure that opens or closes itself when a status changes.

### Sounds (`lib/sound`, `lib/sounds`)

Interactive motion + agents components play short synthesized Web Audio recipes — nothing is downloaded. Wrap the app once in `SoundProvider` from `@kumix/ui/lib/sound` to mute (`enabled={false}`) or scale (`volume`) every sound; `useSound` gives a component a stable `play()` that no-ops while muted. Recipes are one per file: `import { selectSound } from "@kumix/ui/lib/sounds/select"` (`tap`, `tick`, `pop`, `success`, `error`, `warning`, `notify`, …). Games use `lib/game-sounds`, Bookshelf uses `lib/book-sounds`; all share one `AudioContext` via `lib/audio-context`.

### Localization (`lib/i18n`)

Every component with user-visible strings accepts a `labels` prop and resolves strings through `useMessages(namespace, defaults, labels)`. Wrap your app once in `LocaleProvider` from `@kumix/ui/lib/i18n` to translate app-wide: `locale` (BCP 47) drives `Intl.NumberFormat` for every number interpolated into a message, `messages` maps component namespace → translated keys and falls back to English defaults. Message templates use `{name}` placeholders and stay JSON-serializable (no plural forms — write messages that read correctly for any count). Each component's default dictionary is exported next to it (e.g. `walletCardMessages` from `motion/wallet-card`, `treemapMessages` from `charts/treemap`).

## Styling

- Tokens live in `@kumix/ui/theme` (`--background`, `--primary`, `--sidebar`, extended `--success` / `--info` / `--warning` / `--invert`, …).
- Minimal app CSS setup:

  ```css
  @import "tailwindcss";
  @import "shadcn/tailwind.css";
  @import "@kumix/ui/theme";
  ```

  Requires `tailwindcss` and `shadcn` as devDependencies.

- Dark mode: `.dark` class (see `theme.css`).

## Development (monorepo)

```bash
bun install
bun run build --filter=@kumix/ui
bun run types:check --filter=@kumix/ui
bun run lint
```

Manual checks from the repository root, separate from `bun run test`:

```bash
# Expected: select function
(cd packages/ui && bun -e 'import { createDataGridSelectColumn } from "@kumix/ui/reui/data-grid/data-grid-table"; import { pruneIncompleteFilterRules } from "@kumix/ui/reui/filters/filters"; console.log(createDataGridSelectColumn().id, typeof pruneIncompleteFilterRules)')
bun build packages/ui/scripts/check-reui.tsx --target browser --minify-identifiers --outdir node_modules/.reui-check
```

Load the generated `check-reui.js` in an empty HTML body. The page title reports `PASS` or the failed check for grid pinning, loading menus or signature preview labels.

Refresh registry sources (from `packages/ui`; `@reui` / `@beui` registries come from `components.json`):

```bash
bunx shadcn@latest add <name>        # components/ui (shadcn base-nova)
bunx shadcn@latest add @reui/<name>   # components/reui
bunx shadcn@latest add @beui/<name>   # components/motion + components/agents
node scripts/fix-imports.mjs          # REQUIRED after CLI adds
```

`fix-imports.mjs` rewrites `@/lib/utils` → `@kumix/utils`, converts `@/components/*` / `@/hooks/*` / `@/lib/*` to relative paths, handles all registries (`ui`, `reui`, `motion`, `agents`, `charts`, `custom`), and prepends `"use client"` when missing.

## License

MIT © Kumix Labs
