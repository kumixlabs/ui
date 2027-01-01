# @kumix/ui

## 0.13.0

### Minor Changes

- [`3875e96`](https://github.com/kumixlabs/ui/commit/3875e96875b710c71e8bc38f9f2b3280a535c034) Thanks [@lukmanaviccena](https://github.com/lukmanaviccena)! - Add a DataGrid selection column helper, accessible grid names, controlled filter popovers, date operators, and query pruning. Expose Kanban drag state, clipboard errors, localized phone and signature controls, and optional signature history reset.
  
  Keep focus during grid reloads, close inactive menus, improve drag feedback and badge contrast, and reset the OTP cursor when a controlled code is cleared.

## 0.12.0

### Minor Changes

- [`f252305`](https://github.com/kumixlabs/ui/commit/f2523050796d61bc67b3deabad46774c435eb18f) Thanks [@lukmanaviccena](https://github.com/lukmanaviccena)! - Add `ArcDock` at `@kumix/ui/motion/arc-dock`. Improve keyboard focus in popovers, dropdowns, listboxes and date range pickers. Keep nested menus and tooltips above popovers and fix disappearing letters in `ReasoningText`.

## 0.11.0

### Minor Changes

- [`bf2f859`](https://github.com/kumixlabs/ui/commit/bf2f859e46406a471de281c3f8fdd9ec38d9b419) Thanks [@lukmanaviccena](https://github.com/lukmanaviccena)! - Add `DotHistogram` to Charts and `ParticleMorph`, `SplitFlap` and `Volvelle` to Motion. Export `useHydratedReducedMotion` from `hooks/use-hydrated`, `SPRING_BOUNCE` from `lib/ease`, and `markdownCodeProps` and `markdownFences` from `reui/code-block/code-block`.

  Fix Event Calendar placement across daylight saving transitions. Keep the selected file when `useFileUpload` rejects a replacement in single-file mode.

  **Breaking changes:** The `reui/data-grid/` modules `data-grid-cell-selection`, `data-grid-column-filter`, `data-grid-column-visibility`, `data-grid-table-dnd`, `data-grid-table-dnd-rows` and `data-grid-table-virtual` have been removed. Use `DataGridTable` from `@kumix/ui/reui/data-grid/data-grid-table` for standard rows. Migrate editing, column controls, drag reordering and virtualization separately. Replace `reui/filters/filters-date` with a custom `field.editor` for dates.

## 0.10.1

### Patch Changes

- [`58edfe6`](https://github.com/kumixlabs/ui/commit/58edfe69539a73107855915b9cdaa151dba9a380) Thanks [@lukmanaviccena](https://github.com/lukmanaviccena)! - Fix `ToastContainer` so `defaultDuration` applies when a helper omits the duration. Refresh `AnimatedToastStack`, add the beUI `Toaster` and `toast` API, and add `LiquidActionMenu`. The stack renderer now manages countdowns; `useAnimatedToastStack` no longer returns `pause` or `resume`.

## 0.10.0

### Minor Changes

- [`65dd712`](https://github.com/kumixlabs/ui/commit/65dd7123cef93b58c40ecb2c8c7d9b63f41ebba8) Thanks [@lukmanaviccena](https://github.com/lukmanaviccena)! - Add six Motion components: `BackToTop`, `ClapButton`, `PasswordReveal`, `PinButton`, `ResendButton`, and `TaskCheck`. Import each from its own `@kumix/ui/motion/*` subpath.

## 0.9.0

### Minor Changes

- [`9e3b8b6`](https://github.com/kumixlabs/ui/commit/9e3b8b6d7e82d9c1b0fb9d3dd9bfd6da15c40899) Thanks [@kumixio](https://github.com/kumixio)! - Added `motion/swipe-deck` — `SwipeDeck`, a card stack you swipe left or right. The top card follows the pointer and tilts around the point you grabbed it; past `threshold`, or on a fast flick, it flies off with its release speed while the cards behind lean forward and glide up a slot. Drag up or down rubber-bands instead of scrolling. Pass, undo and like buttons sit under the deck (`controls`, custom `leftIcon`/`rightIcon`), undo brings the last card back in from the side it left. Decisions are controlled through `value`/`onValueChange` (or `defaultValue`) as `{ id, direction }` records, with `onSwipe` and `onUndo` callbacks. Cards behind the top one are `inert`, the deck announces "Liked x" / "Passed on x" / "Brought back x" through a polite live region, and strings come from `swipeDeckMessages` (`labels` or `LocaleProvider`). Optional `sound` plays a whoosh per swipe and a lift on undo, muted by `SoundProvider`. No new peer dependencies.

  Fixed `motion/collapsible` content no longer squashes its children when they change size: the layout animation projects position only.

  Fixed `ui/input-group` focus ring, invalid ring, disabled fill and opacity no longer apply when the focused, invalid or disabled control lives inside a popover (for example a combobox list) rather than directly in the group. Matches upstream shadcn `base-nova`.

## 0.8.2

### Patch Changes

- [`c903eca`](https://github.com/kumixlabs/ui/commit/c903eca598be7cbdee70e64fd67ce5ce06a8d8b4) Thanks [@kumixio](https://github.com/kumixio)! - Added `motion/flight-seat-map` — `FlightSeatMap`, an airline seat picker that draws the cabin as a tilted 3D floor from a `layout` (`columns` with an empty string for aisles, `sections` pricing rows as `standard`/`extra-legroom`/`premium`, `exitRows`, `skipRows`). Each entry in `passengers` takes one seat through a switcher, `taken` seats are blocked, and the selection is controlled with `value`/`onChange` or starts from `defaultValue` (`SeatSelection` = passenger id → seat id or `null`). The grid is one tab stop with arrow-key movement, every seat has a tooltip, a legend explains the fabric colours and a summary totals the prices in `currency`. Seats stand up row by row when the cabin scrolls into view; reduced motion skips the intro. Strings go through `labels` over `flightSeatMapMessages`. No new peer dependencies.

  Fixed `ui/item` `xs` variant to also drop its padding inside a `data-slot="menu-content"` container, matching the existing `dropdown-menu-content` rule.

## 0.8.1

### Patch Changes

- [`6acd22a`](https://github.com/kumixlabs/ui/commit/6acd22a65175ab8558432df70309fda73e2d7528) Thanks [@kumixio](https://github.com/kumixio)! - Fixed `motion/animated-toast-stack` sound: `sound` now plays per status — rising mallet notes for success, falling wooden knocks for error, a bell for info and neutral, a soft pop when a loading toast appears — and a loading toast that settles on success or error plays that result. One sound per update, ranked so an error is never drowned out by a batch. Still off by default and still muted by `SoundProvider`.

  Fixed `motion/animated-toast-stack` layout: a long title clamps to two lines instead of truncating (`line-clamp-2`, `wrap-break-word`), the pill grows from 40px to fit, and the count stays aligned to the first line. Chips, close and action buttons use `bg-foreground/6` and the fixed layer uses `z-200` (Tailwind v4 opacity and z-index syntax).

  Fixed keyboard focus visibility: `motion/tabs` triggers (default and pill variants) draw a `focus-visible` outline inside the tab so a scrolling tab list cannot clip it; `motion/bouncy-accordion` triggers use the same inset outline, since the theme's muted fill matched the card and was invisible; `motion/date-range-picker` choice buttons and day cells ring in `muted-foreground` against `background` instead of `ring`/`card`.

## 0.8.0

### Minor Changes

- [`713cdc7`](https://github.com/kumixlabs/ui/commit/713cdc75285646efdf25d5d60d74a7852911d986) Thanks [@kumixio](https://github.com/kumixio)! - Added `motion/qr-code` — `AnimatedQrCode`, a canvas QR that builds in as a swarm of pieces, a spreading ripple, a scan sweep or rising smoke, and plays the build backwards on `shown={false}`. Encodes with `uqr` (new optional peer); exports `qrCodeMessages` and the `QrCodeVariant`/`QrCodeOrigin`/`AnimatedQrCodeProps` types. Reduced motion falls back to a plain fade.

  Fixed: `motion/tooltip` closes when its anchor becomes `inert` (watched with a `MutationObserver`, including ancestors and detached anchors), so a label no longer stays visible over a modal or inert region; `open`/`onOpenChange` now describe the request while `inert` anchors force the rendered state.

  Fixed: `useDismiss` accepts `layerRef` so an overlay can register a different boundary (the portaled panel) for other layers' outside presses and focus traps, which `motion/tooltip` uses to let overlays above it own Escape and Tab.

  Fixed: `motion/combobox` input keeps a single font-size utility so caller classes override it, and sizes to at least 16px on coarse pointers or touch devices to stop iOS zooming on focus.

## 0.7.0

### Minor Changes

- [`afbd82b`](https://github.com/kumixlabs/ui/commit/afbd82b1f6797f9441ae60297e93b9a13f35196e) Thanks [@kumixio](https://github.com/kumixio)! - Added motion components: `add-to-cart`, `animated-sidebar/*`, `animated-toast-stack/*`, `attachment-upload/*`, `bookmark-button`, `click-burst`, `confetti`, `copy-button`, `delete-button`, `download-button`, `dropdown-menu/*`, `follow-button`, `like-button`, `lock-toggle`, `message-status`, `mute-toggle`, `notification-bell`, `poll-vote`, `reaction-picker`, `refresh-button`, `send-button`, `share-button`, `star-rating`, `status-icon`, `text-morph`, `upvote-button`, `wave-reveal`; agents components `ai-sidebar/*`, `clip-resize-frame`, `context-meter`, `icon-swap`, `voice-note`; and parts for existing `combobox/*`, `date-range-picker/*`, `menu/*`.

  Added synthesized UI sounds: `SoundProvider`/`useSound` from `lib/sound`, one recipe per file under `lib/sounds/*`, with `lib/layers`, `lib/scroll-lock`, `lib/merge-refs`, `lib/color`, `lib/touch` helpers. Sounds are on by default — wrap the app in `<SoundProvider enabled={false}>` to mute.

  Added hooks `use-controllable`, `use-copy`, `use-status-open`. Updated reui (`cascader`, `event-calendar`, `filters`, `gantt`, `code-block`, `tree`, …), charts (`xy` model/scale/axis infra) and existing hooks (`use-dismiss` layer stack + `outsidePress`/`focusOutside`, `use-slider`, `use-focus-trap`, `use-modal-scope`).

  Fixed: `dir/index.tsx` entries (`motion/multi-select`, `motion/wallet-card`, `motion/button`, `motion/table`, `motion/availability-scheduler`, `agents/agent-activity`, `agents/approval-card`) now resolve at `@kumix/ui/<group>/<dir>` as documented — the undocumented `.../<dir>/index` path no longer exists. Replaced all `@/` alias imports with relative paths; refreshed README, AGENTS and CONTRIBUTING to match the current layout.

## 0.6.0

### Minor Changes

- [`61f41fc`](https://github.com/kumixlabs/ui/commit/61f41fc13697eb77b58fa07bc4f644c741c1c3ad) Thanks [@kumixio](https://github.com/kumixio)! - Localization infrastructure: new `lib/i18n` (`LocaleProvider`, `useMessages`, `useLocale`, `formatNumber`) gives every component with user-visible strings a `labels` prop and a sibling `messages.ts` English dictionary. Resolution order is `labels` → provider messages for the component namespace → built-in defaults; `{name}` placeholders stay JSON-serializable and numbers are formatted with `Intl.NumberFormat` for the provider's locale. Applied across 114 files (motion, agents, charts, combobox/table/wallet-card parts). All `lib/*.tsx` are now standalone tsdown entries so `lib/i18n`'s React context is one shared instance.

  New components: `before-after-slider` (drag divider comparing two layers, optional sweep-on-first-view hint), `bookshelf` (3D book spines that pull out and open; `BookshelfBook` items, page-turn sounds via new `lib/book-sounds`), `dropdown-menu` (animated compound menu: Trigger/Content/Item, checkbox and radio items, submenus, portal positioning), `slide-game` (casino slide-under game with `slideResult(random, houseEdge)` payout helper). New shared `motion/casino/game-parts.tsx` (multiplier format and heat colors, recent-rounds strip, sound toggle) now backs crash, mines and slide-game; `treemap/model` exports `ResolvedNode`.

  Dependency bumps: `motion` 14.14.0, `lucide-react` 1.77.0, `react-resizable-panels` 4.24.1, `recharts` 3.11.0, `tailwind-merge` 3.7.1, Biome 2.6.8, Turbo 2.11.13, bun 1.4.5.

## 0.5.0

### Minor Changes

- [`2f7a690`](https://github.com/kumixlabs/ui/commit/2f7a69066ccf6f1f5630f0eeaf8244f266d7c5cd) Thanks [@kumixio](https://github.com/kumixio)! - New game components: `crash` (multiplier-climb game with balloon + tower stage designs, shared `use-crash-game` model, exported `crashPoint`/`growth`/`timeAt`/`milestone` helpers), `mines` (gem/mine grid with cash-out, exported `minesMultiplier`/`formatMultiplier`), `plinko` (ball drop through peg rows, `plinkoSlots(rows)` generator, `onLand` callback).

  New shared audio libs: `lib/audio-context` (page-wide ref-counted Web Audio context, closes after last player disposes) and `lib/game-sounds` (synthesized pentatonic gem chimes, blast, cash-out arpeggio). `tick-sound` now builds on `audio-context` and `play(rate?)` pitch-bends the tick; `ease` exports `EASE_IN` for falling/thrown motion.

  `bouncy-accordion` simplification: row and content springs are local (no shared layout projection on text content); gap spring no longer overshoots, so adjacent rows never briefly overlap.

  `fix-imports.mjs` now also processes `.ts` files in `components/**` (previously `@/` aliases in game/model `.ts` files were skipped) and no longer duplicates the `"use client"` directive when it follows a `biome-ignore` comment.

  Dependency bumps: `motion` 14.10.1, `lucide-react` 1.70.0, `react-resizable-panels` 4.21.0, `shiki` 4.6.0, `@tanstack/react-virtual` 3.14.26, `tsdown` 0.23.7, Biome 2.6.6, `glob` 14.0.4, `rimraf` 6.1.4.

## 0.4.4

### Patch Changes

- [`0eb221c`](https://github.com/kumixlabs/ui/commit/0eb221cadfaa1c3febf3d144363468a3ef107b42) Thanks [@kumixio](https://github.com/kumixio)! - New charts: `bar-chart` (grouped/stacked layouts, vertical/horizontal orientation), `line-chart` (line/area variants, curve options), `sankey-chart` (flow diagram), `sparkline` (inline mini-trend with gap handling for missing values), plus shared `xy/` model/scale/axis/tooltip/inspection infrastructure consumed by them (no public entry).

  New motion components: `avatar-group` (stack + overflow count, initials fallback), `card-dealer` (deck→hand→pile draggable card zones), `pagination` (page window with ellipses, controlled/uncontrolled, exported `paginationRange` helper).

  New `lib/focusable` shared `FOCUSABLE_SELECTOR` (adds `input[type=hidden]` exclusion) — `use-modal-scope` focus trap now uses it.

  Fixes: `morphing-modal` view transitions lift the outgoing view out of flow (popLayout takes the motion ref directly) so the panel no longer grows to combined view heights; `popover-morph` keyboard open path moves focus to the first item itself and seeds `d`/`cx` motion values before keyframes; `loader` seeds `d`/`cx` to avoid `undefined` attribute writes; `composition-chart` crosshair tracks touch directly with spring layout disabled while touching.

  Dependency bumps: `motion` 14.9.0, `lucide-react` 1.66.0, `react-resizable-panels` 4.16.0, `@tanstack/react-virtual` 3.14.24, `tsdown` 0.23.4, Biome 2.6.4, bun 1.4.4.

## 0.4.3

### Patch Changes

- [`e0195a8`](https://github.com/kumixlabs/ui/commit/e0195a8f25b120aa0bf81340670a728e1a0e5116) Thanks [@kumixio](https://github.com/kumixio)! - Add `motion/timeline`: pointer-drag horizontal event carousel with flick-glide spring focus (controlled `value`/`onValueChange` or uncontrolled), and optional backdrop layers — drifting year numerals, gap ruler ticks, fan cables. Reduced-motion renders without glide.

  Lint toolchain: Biome 2.6.2 with `@kumix/biome-config` 0.2.0 — Tailwind rules enabled (`useTailwindSortedClasses` autofix re-sorts class strings across the package), `noTailwindRestyledComponents`/`noTailwindRawColors` disabled for `packages/ui/src/components/**` (className forwarding is the library API; status palette colors are intentional), `noComponentHookFactories` disabled for `ui/calendar.tsx` (react-aria render-prop factories need `locale` scope).

  Fixes: `event-calendar` date clamping keeps `Date` types via new `maxDate`/`minDate` helpers instead of `Math.max`/`Math.min` (which collapse to `number`); cascader/data-grid dynamic class strings move to `cn()`; `data-grid-table-dnd` drag cursor classes.

  Dependency bumps: `motion` 14.5.0, `lucide-react` 1.61.0, `@paper-design/shaders-react` 0.0.82, `react-resizable-panels` 4.14.8, `turbo` 2.11.10.

## 0.4.2

### Patch Changes

- [`b6a8c34`](https://github.com/kumixlabs/ui/commit/b6a8c3407e96c2f463c2a951ffe9d8ec45aa780b) Thanks [@kumixio](https://github.com/kumixio)! - Add shadcn `ui/code-block` (copy button, line numbers, wrap, variants) and `ui/trace` (collapsible trace lines for agent runs), new hooks `use-focus-trap`, `use-listbox`, `use-highlighted-code`, and `lib/highlighter` (lazy Shiki core, 14 languages + `ansi`).

  Motion: `tabs` gains spring-tracked pill and `icons="always" | "selected"`; `select` / `select-morph` adopt the shared listbox keyboard model (arrows, Home/End, typeahead) with focus returning to the trigger; `drawer` and `bottom-sheet` trap focus while open (stack-aware, Escape closes); animation tuning across `action-swap`, `animated-badge`, `bloom-menu`, `bouncy-accordion`, `morphing-modal`, `otp-input`, `popover`, `popover-morph`, `radio`, `shader-background`, `shared-layout-bg`, `swipeable-list`, `feedback-widget`.

  ReUI: React Compiler compatibility for `event-calendar`, `date-selector`, `gantt`, and `data-grid` (`"use no memo"` on interactive parts, selector-based clock/index reads); `cascader` fixes async deep links and page-loaded levels after `loadKey` changes (stub levels, more-row); `file-type` adds 30+ extensions (mdx, numbers, parquet, sqlite, vue, svelte, astro, graphql, wasm, …) and a custom short `label`; `autocomplete` hides its scroll area when the list filters to empty.

  Dependency bumps: `turbo` 2.11.9, `react`/`react-dom` 19.3.1, `motion` 14.4.0, `lucide-react` 1.59.0, `@tanstack/react-virtual` 3.14.21, `@headless-tree/core` 1.8.0, `react-resizable-panels` 4.14.7.

## 0.4.1

### Patch Changes

- [`1844fbc`](https://github.com/kumixlabs/ui/commit/1844fbcf5f475153138af8003bd78f20a8aefb35) Thanks [@kumixio](https://github.com/kumixio)! - New components: `motion/card`, `motion/color-picker`, `motion/morphing-search-chips`, `motion/tooltip/grace`, `reui/color-picker`, `reui/emoji-picker`, `reui/file-type`, `charts/candlestick-chart`, `charts/donut-chart`.

  Tooltip rewrite: `TooltipProvider` context, arrow support, `followCursor`, grace area via `@floating-ui/dom`.

  DataGrid: adaptive pagination, column reorder target fix, pinned cell hover background, table foot border CSS perf.

  Dep bumps: `@base-ui/react` 1.9.0, `motion` 14.1.1, `@tanstack/react-table` 9.3.1, `lucide-react` 1.56.0.

  Lint fixes: `useIterableCallbackReturn` in emoji-picker, removed unused biome-ignore suppressions, duplicate `"use client"` directives, triple-slash import typo.

## 0.4.0

### Minor Changes

- [`5c80c6c`](https://github.com/kumixlabs/ui/commit/5c80c6cfe966a5cfb26a1876b4169017b650fa94) Thanks [@kumixio](https://github.com/kumixio)! - Add data visualization and financial charts (`bump-chart`, `composition-chart`, `funnel-chart`, `heat-calendar`, `liquidity-heatmap`, `order-book`, `price-target-fan`, `returns-calendar`, `status-bar`, `treemap`, `volume-profile`), new Motion components (`alert`, `arc-picker`, `aspect-ratio`, `collapsible`, `date-range-picker`, `knockout-bracket`, `knockout-wheel`, `morphing-lightbox`, `prediction-market`, `prediction-market-card`, `sortable-list`, `sortable-stack`, `swap`, `wallet-card`), `voice-orb` agent component, `signature-pad` and `time-picker` ReUI components, and `use-modal-scope` hook. Add `global` search scope support and disabled node guards to `cascader`, and improve `data-grid` column header, drag-and-drop, and virtual scroll syncing. Bump `motion` to v14, `lucide-react` to v1.52.

## 0.3.18

### Patch Changes

- [`3b4207a`](https://github.com/kumixlabs/ui/commit/3b4207a40362a817961178bf497584d5b4db3d6c) Thanks [@kumixio](https://github.com/kumixio)! - Add `breadcrumb` and `color-selector` motion components, migrate motion `tooltip` positioning to `@floating-ui/dom` with cursor-following support, optimize `popover-morph` surface unmounting and trigger ref memoization, improve `kanban` pointer-within collision targeting, and clean up dead test references.

## 0.3.17

### Patch Changes

- [`9932db2`](https://github.com/kumixlabs/ui/commit/9932db221646ef143e8162ad22c052846ff7ec78) Thanks [@kumixio](https://github.com/kumixio)! - Fix data grid column Move Left/Right to target rendered visible columns within the same pin bucket and skip grouped columns, replace expensive `:has()` ancestor selector for table footer border with direct tfoot border styling, gate pinned cell hover background on `columnsPinnable`, and normalize interactive hover/active tint colors across motion and agent components from primary tints to neutral muted tokens.

## 0.3.16

### Patch Changes

- [`8b159a1`](https://github.com/kumixlabs/ui/commit/8b159a1c237ccccd2d130d994d57e96b14514747) Thanks [@kumixio](https://github.com/kumixio)! - Replace block-based data grid pagination with adaptive sliding-window that always shows first/last page and ellipsis jumps, add `EVENT_TRACK_WIDTH` CSS calc gutter to event calendar time grid and resource view so the bare strip beside a full-width event reaches the column create handler, fix React Compiler virtualizer freeze in cascader with `"use no memo"`, rename `user-select-none` to `select-none` in data grid resize handle, and document `defaultOperator` fallback behavior in filters.

## 0.3.15

### Patch Changes

- [`9d0dee4`](https://github.com/kumixlabs/ui/commit/9d0dee45a18d9d1f337a39c42499203e4fcbadd0) Thanks [@kumixio](https://github.com/kumixio)! - Extract tooltip animation surface into `motion/tooltip-surface` (`TooltipSurface`), add controlled mode with `anchorRef`/`anchorPoint`/`open`/`onOpenChange` to `Tooltip`, extract scored fuzzy search into `lib/command-search` (`searchCommands`) used by `CommandPalette`, fix toast icon alignment for multi-line content, tune tab indicator spring to prevent scrollbar flash, clean up broken CSS selectors in `autocomplete`/`number-field`/`frame`, and widen `useDismiss` ref type to support SVG elements.

## 0.3.14

### Patch Changes

- [`911bde1`](https://github.com/kumixlabs/ui/commit/911bde1448a9c9941f9fa17d1d4fc42f5eb87d7a) Thanks [@kumixio](https://github.com/kumixio)! - Add `InlineSlider` component (`motion/range-slider-inline`), update `RangeSlider` with dynamic track width observation and aligned handle geometry, and restore `cn` imports to `@kumix/utils` (removing `cn` peer dependency, bumping `@kumix/utils` to >=0.3.0).

## 0.3.13

### Patch Changes

- [`b0756b0`](https://github.com/kumixlabs/ui/commit/b0756b05e49295d5df190b5640df586ddac52cb1) Thanks [@kumixio](https://github.com/kumixio)! - Fix Tailwind v4 class syntax and migrate `cn` imports to the `cn` package: rewrite `transform-[...]` to `[transform:...]` in toast, fix invalid `group-has-focus-visible/` variants to `group-has-[:focus-visible]/`, replace `@kumix/utils` `cn` imports with the `cn` package (new required peer), and bump `@base-ui/react` to ^1.8.0 and `lucide-react` to ^1.41.0.

## 0.3.12

### Patch Changes

- [`b870621`](https://github.com/kumixlabs/ui/commit/b87062161c2865bd7ba2fd7b61ce76296e08591e) Thanks [@kumixio](https://github.com/kumixio)! - data-grid: i18n column header menu labels (Asc/Desc/Pin to left/Pin to right) and dependency updates (lucide-react, tsdown)

## 0.3.11

### Patch Changes

- [`5daa810`](https://github.com/kumixlabs/ui/commit/5daa810fd38bb7d14e373ea0d78e0dc5e68ecf6c) Thanks [@kumixio](https://github.com/kumixio)! - feat(ui): data grid cell selection, i18n, column virtualizer, quick-create row; motion adaptive-stepper, liquid, multi-select

## 0.3.10

### Patch Changes

- [`b5ceb6d`](https://github.com/kumixlabs/ui/commit/b5ceb6d039cf54ecd47d50b17fb3f1031c91dd78) Thanks [@kumixio](https://github.com/kumixio)! - Add ReUI `code-block` (Shiki syntax highlighting, ANSI colors, collapsible sections) and beUI motion components `file-tree`, `expandable-control`, `expanding-arrow-button`, plus `MetallicButton` variant. Gantt gains baselines (planned windows, variance, custom renderers), dependency arrows, and `enforceCanDrop` drop rejection. Availability-scheduler start/end options now filter and clamp into valid ranges.

## 0.3.9

### Patch Changes

- [`b46d6eb`](https://github.com/kumixlabs/ui/commit/b46d6eb228f68b099f96571a210f89926492c8e1) Thanks [@kumixio](https://github.com/kumixio)! - fix: resolve keyboard highlight during render instead of passive effects — `ai-sidebar` roving tabindex no longer skips on first paint/SSR, `command-palette` + `morphing-search` cursor holds row id stamped with query (Enter can't commit wrong row after list changes), `combobox` keeps filtering by the open query during exit animation. Adds `use-on-open` + `use-row-cursor` hooks and `combobox/use-active-option`.

## 0.3.8

### Patch Changes

- [`e41a63e`](https://github.com/kumixlabs/ui/commit/e41a63ea0819e26e3e33401150e19bad6bc4084e) Thanks [@kumixio](https://github.com/kumixio)! - Add ReUI cascader (multi-column, async, i18n), split ReUI filters into a `filters/*` directory (builder, chip, date, DnD, advanced), and add beUI morphing-search. Introduce `lib/presence-gate` and rework fixed overlays (bottom-sheet, drawer, morphing-modal, morphing-search, center-morph-modal, command-palette, animated-sidebar, attachment-upload, project-folder) to release interaction on exit start via `PresenceGate`, removing the full-viewport wrapper that clipped edge sampling. Fix text-shimmer to respect `prefers-reduced-motion` in installed copies. Align checkbox, radio-group, switch, and field focus styles with the `group-has-focus-visible/field-label` pattern.

## 0.3.7

### Patch Changes

- [`d507ef6`](https://github.com/kumixlabs/ui/commit/d507ef6faedb0298912a769bb36b1b6a69dd8044) Thanks [@kumixio](https://github.com/kumixio)! - fix: iOS Safari touch, gesture and narrow-width defects across the component set

## 0.3.6

### Patch Changes

- [`e1c25fa`](https://github.com/kumixlabs/ui/commit/e1c25fabe7aa5841741bfa3a590babbeda57e86c) Thanks [@kumixio](https://github.com/kumixio)! - update dependencies and improve motion components
  - Bump react-resizable-panels to version 4.12.3
  - Enhance BottomSheet component with accessibility improvements
  - Refactor ActionSwapText component for better performance
  - Add unique IDs for accessibility in BottomSheet component
  - Update styles in ComboboxList and TabsTrigger components
  - Add project folder block components

## 0.3.5

### Patch Changes

- [`9f5322e`](https://github.com/kumixlabs/ui/commit/9f5322e9be00239d369552cba01a0645d19beedc) Thanks [@kumixio](https://github.com/kumixio)! - Fix popover goo layer hiding trigger label in Safari by replacing SVG mask with clip-path, reuse TextScramble in ReasoningText scramble variant, add renderWorkingStatus/renderCompletedStatus render props to agent-activity, add @beui/combobox to add:beui:components script

## 0.3.4

### Patch Changes

- [`8ecfcde`](https://github.com/kumixlabs/ui/commit/8ecfcdea3062232aa6e4e6b49b124c2659d6eb1c) Thanks [@kumixio](https://github.com/kumixio)! - Add motion `signup-form` component and `aria-describedby` support on motion `checkbox`.
  Bump `@paper-design/shaders-react` to ^0.0.80. Fix `signup-form` in beui:blocks add script.

## 0.3.3

### Patch Changes

- [`a189553`](https://github.com/kumixlabs/ui/commit/a189553a50d64955eefbb288c5cc9ea5bc20240c) Thanks [@kumixio](https://github.com/kumixio)! - Add `peerDependenciesMeta` — 21 peers now optional (6 required: react, @kumix/utils, @base-ui/react, class-variance-authority, lucide-react, motion). Add `ButtonLink` (anchor variant) to motion/button. Add `morphing-tabs` component. Expand data-grid sort functions to full v9 set (alphanumeric, datetime, case-sensitive). Add drag-to-create range readout in event-calendar (all views). Add `QuestionnaireChoiceDescription` to questionnaire. Fix animated-toast-stack alignment.

## 0.3.2

### Patch Changes

- [`0336441`](https://github.com/kumixlabs/ui/commit/0336441d990a85985e336f4f871ca18ec7b1c08c) Thanks [@kumixio](https://github.com/kumixio)! - Add beUI AI agent components under `components/agents/` (20 files: prompt-input, message-scroller, ai-sidebar, code-block, citations, file-diff, image-generation, todo-list, tool-approval, tool-result, streaming-response, agent-code, agent-disclosure, chat-app, message, message-bubble, message-context, agent-activity/_, approval-card/_, loading-states/*). Add shadcn `questionnaire` component. Add `lib/favicon.ts` and `lib/text-shimmer.ts`. Migrate data-grid from TanStack Table v8 to v9 (`useReactTable` → `useTable`, `tableFeatures()` API, `columnResizing` state, `start`/`end` pinning, `Subscribe` for React Compiler, `sortFn` naming). Remove `ui/sonner` (superseded by `custom/toast`). Add `shiki` peer dep for `agents/code-block`. Update `fix-imports.mjs` to handle `components/agents/` paths.

## 0.3.1

### Patch Changes

- [`a77b10f`](https://github.com/kumixlabs/ui/commit/a77b10f5f800ba83c5eaa40fad650124c99ec6da) Thanks [@kumixio](https://github.com/kumixio)! - Add 19 new beUI motion components: attachment-upload, availability-scheduler, bloom-menu, command-palette, dynamic-island, expandable-action-bar, expandable-tabs, feedback-widget, file-upload, infinite-masonry, notification-stack, not-found (5 variants), otp-input, overflow-actions, swipeable-list. Fix toast icon alignment. Add custom/confirm-dialog (ConfirmDialog + ConfirmSignOut) and custom/toast (global toast helpers wrapping animated-toast-stack).

## 0.3.0

### Minor Changes

- [`32ce5b0`](https://github.com/kumixlabs/ui/commit/32ce5b06e0a6bbc1c7fe5a2b52e02e5c790ee2ed) Thanks [@kumixio](https://github.com/kumixio)! - Add beUI (Motion-based animated components) registry under `components/motion/`, shared utilities under `lib/`, and new hooks. Export map now includes `./lib/*` and `./motion/*`.

## 0.2.4

### Patch Changes

- [`5f1e89f`](https://github.com/kumixlabs/ui/commit/5f1e89fc72e57bcc0e4267caf40368c2667667ad) Thanks [@kumixio](https://github.com/kumixio)! - Adjust CSS variables for improved theming in theme.css & update font classes to use 'font-heading' in various UI component files for consistency.

## 0.2.3

### Patch Changes

- [`924544a`](https://github.com/kumixlabs/ui/commit/924544a557e33b6efdbc29326a8f7314e40a47b3) Thanks [@kumixio](https://github.com/kumixio)! - Sync ReUI registry upstream: data-grid `scrollToRowIndex` API, event-calendar RFC 5545 recurrence LIMIT filters and DnD pointer-scoping fixes, gantt ctrl/cmd wheel-zoom, kanban and sortable concurrent-safe mounted gate, new `icon-tile` component, and type-import housekeeping across components.

## 0.2.2

### Patch Changes

- [`b0d2053`](https://github.com/kumixlabs/ui/commit/b0d205346b001cb554b051e94edc8f34ff8c7278) Thanks [@kumixio](https://github.com/kumixio)! - Update event calendar agenda view styles
  - Adjust styles to remove the bottom border from the last agenda item to prevent double borders with the calendar container.
  - Enhance the sticky header to account for custom scrollbar visibility, ensuring it does not overlap with the header background.

## 0.2.1

### Patch Changes

- [`303d104`](https://github.com/kumixlabs/ui/commit/303d1049308ac12bcf8fa4c4fafb0acce577c215) Thanks [@kumixio](https://github.com/kumixio)! - Remove `peerDependenciesMeta` so all declared peers are required; update install docs accordingly.

## 0.2.0

### Minor Changes

- [`1ffb990`](https://github.com/kumixlabs/ui/commit/1ffb990b5bad9f16eff9db7c954940f6bfcdef33) Thanks [@kumixio](https://github.com/kumixio)! - Rebuild `@kumix/ui` around **shadcn/ui** (Base UI, base-nova) and **ReUI** components.
  - Ship shadcn primitives under `components/ui` and ReUI under `components/reui` (data-grid, event-calendar, gantt, filters, kanban, and more).
  - Per-file ESM exports (no barrel); CSS via `@kumix/ui/css` and `@kumix/ui/theme`.
  - Internal imports use relative paths and `@kumix/utils` (no `@/` aliases in published source).
  - Drop the separate shadcn package layout; single `@kumix/ui` package for consumers.

## 0.1.3

### Patch Changes

- [`366ad09`](https://github.com/kumixlabs/ui/commit/366ad09db13a71ab5826e59584ab7cb8d6761ddf) Thanks [@kumixio](https://github.com/kumixio)! - Add a new `@kumix/ui/css/source` export.

  The package now ships a dedicated `source.css` entry (emitted as `dist/source.css`) containing the Tailwind `@source` directive for the package. Consumers on Tailwind v4 can import `@kumix/ui/css/source` to make their build scan the compiled component classes without pulling in the full theme stylesheet from `@kumix/ui/css`.

## 0.1.2

### Patch Changes

- [`50f4508`](https://github.com/kumixlabs/ui/commit/50f4508963dd51167080066e6d5c321384f44bb0) Thanks [@kumixio](https://github.com/kumixio)! - Add new components: `Attachment`, `Bubble`, `Chart` (Recharts-based), `Combobox`, `DirectionProvider` (RTL/LTR), `InputGroup`, `Marker`, `Message`, `MessageScroller`, and `NativeSelect`.

  Adds `@base-ui/react` and `recharts` as peer dependencies for the new components.

## 0.1.1

### Patch Changes

- [`4ef5de6`](https://github.com/kumixlabs/ui/commit/4ef5de6d7cff7f38c1633f23f94822599bbf4b24) Thanks [@kumixio](https://github.com/kumixio)! - Add `ErrorBoundary` component and harden several components:
  - **ErrorBoundary**: new component with a default fallback, `onError` callback, and value-based `resetKeys` comparison (previously compared by reference, which could cause reset loops or fail to reset).
  - **Rating**: fix accessibility by removing the dual-focus conflict; the slider role now lives only on the container while stars are non-focusable, plus keyboard navigation (Arrow/Home/End) and correct ARIA slider semantics.
  - **Alert**: fix invalid Tailwind arbitrary-variant syntax (`*:data-slot=alert-icon:` → `*:data-[slot=alert-icon]:`) so icon spacing applies correctly.
  - **useMediaQuery**: reimplement with `useSyncExternalStore` for SSR-safe, concurrent-safe reads without a first-render flash.

## 0.1.0

### Minor Changes

- [`12b268c`](https://github.com/kumixlabs/ui/commit/12b268cc1a560575492f4a5ead4af87d0e3a0f67) Thanks [@kumixio](https://github.com/kumixio)! - Initial release of the Kumix UI React component package.

  This release publishes the first `@kumix/ui` package with component exports, hooks, CSS entry, TypeScript declarations, package validation, and baseline tests.
