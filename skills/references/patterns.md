# Critical component contracts

These rules prevent the most common invalid Kumix UI implementations. Package
source remains authoritative.

## Motion components (beUI)

Motion components use `motion/react` composition, not Base UI. Their APIs differ
significantly from their `ui`/`reui` namesakes — always read source with
`kumix-ui_read_component_code` before use.

### General rules

- All motion components respect `prefers-reduced-motion`. Under reduced motion,
  animations are replaced with instant transitions or disabled.
- Hover-dependent effects (magnetic, tilt-card, tooltip) gate on
  `useHoverCapable()` — touch devices get no phantom hover.
- Sounds are on by default. Mount `<SoundProvider>` **once** at the app root
  (`@kumix/ui/lib/sound`) so users get one mute/volume switch; per-instance
  opt-out is `sound={false}`. Never call `sound.play()` during render — use
  `useSound(recipe, { enabled })` or an event handler.
- Escape and focus respect the overlay stack (`lib/layers`): with a drawer open
  and a `motion/dropdown-menu` opened inside it, the first Escape closes the
  menu, the second closes the drawer; focus stays in the menu while it is open.
- Use animation tokens from `@kumix/ui/lib/ease` (`EASE_OUT`, `SPRING_PRESS`,
  `SPRING_MOUSE`, etc.) for consistency when building custom motion.
- `useSlider` (from `@kumix/ui/hooks/use-slider`) owns the number/drag/keyboard
  logic shared by all range-slider variants. The component owns only visuals.
- `motion/tabs` tracks its active pill via spring (`useSpring` MotionValues), so
  a tab whose width changes when selected still lands right; `icons` prop
  controls trigger icons: `"always"` or `"selected"`.

### Controlled/uncontrolled patterns

Many motion components support both controlled and uncontrolled state:

```tsx
// Controlled
<Checkbox checked={value} onCheckedChange={setValue} />
<Tabs value={tab} onValueChange={setTab}>...</Tabs>

// Uncontrolled (internal state)
<Checkbox defaultChecked />
<Tabs defaultValue="overview">...</Tabs>
```

Always check source for the exact prop names (`onCheckedChange` vs `onChange`,
`value` vs `checked`) — they vary per component and do not always match the
`ui` equivalent.

### Smooth scroll

Wrap the app (or a section) with `SmoothScroll` to enable `useSmoothScroll`:

```tsx
import { SmoothScroll, useSmoothScroll } from "@kumix/ui/motion/smooth-scroll";

// Root
<SmoothScroll>
  <App />
</SmoothScroll>;

// Consumer
const { scrollY, progress, scrollTo } = useSmoothScroll();
```

`scrollTo` accepts px, selector, or element. Falls back to native scroll when
used outside the provider. `ScrollProgress` and `ScrollTo` consume this context
automatically.

### Sidebar composition

`AnimatedSidebar` requires the same nesting as `ui/sidebar`:

```tsx
<AnimatedSidebarProvider>
  <AnimatedSidebar>
    <AnimatedSidebarHeader />
    <AnimatedSidebarContent>
      <AnimatedSidebarGroup>
        <AnimatedSidebarGroupLabel />
        <AnimatedSidebarGroupContent>
          <AnimatedSidebarMenu>
            <AnimatedSidebarMenuItem>
              <AnimatedSidebarMenuButton />
            </AnimatedSidebarMenuItem>
          </AnimatedSidebarMenu>
        </AnimatedSidebarGroupContent>
      </AnimatedSidebarGroup>
    </AnimatedSidebarContent>
  </AnimatedSidebar>
  <AnimatedSidebarInset>{/* page content */}</AnimatedSidebarInset>
</AnimatedSidebarProvider>;
```

The shared-layout active pill uses `layoutId` — only one menu button should be
active at a time.

### Toast stack

```tsx
const { toasts, showToast, dismissToast } = useAnimatedToastStack({
  defaultDuration: 4000,
  limit: 5,
})

return (
  <>
    <button onClick={() => showToast({ title: "Saved", variant: "success" })} />
    <AnimatedToastStack />
  </>
)
```

Renders portalled by default. Drag a toast horizontally to dismiss.

### Loader variants

```tsx
<Loader variant="dots" size="md" />
<Loader variant="metaballs" speed={1.5} />
<Loader variant="percent" label="Loading..." />
```

21+ variants available. Check source for variant-specific props.

### Shader background

```tsx
<ShaderBackground variant="mesh-gradient" speed={0.5} />;
```

Also exports `SHADER_BACKGROUND_VARIANTS` for dynamic selection. Speed `0`
freezes the shader under reduced motion.

### Wheel picker

```tsx
<WheelPicker
  options={["Apple", "Banana", "Cherry"]}
  value={selected}
  onValueChange={setSelected}
  visibleCount={5}
  itemHeight={40}
  sound // optional tick sound
/>;
```

`visibleCount` must be odd. Tick sound uses `@kumix/ui/lib/tick-sound`
internally. Reduced motion renders a native snap-scroll list.

### Table

```tsx
import { Table, type TableColumn } from "@kumix/ui/motion/table"

const columns: TableColumn<Row>[] = [
  { id: "name", header: "Name", editable: true },
  { id: "age", header: "Age", sortable: true },
]

<Table
  data={rows}
  columns={columns}
  getRowId={(r) => r.id}
  selectable
  resizable
  reorderable
  height={400}
  onCellEdit={(rowId, colId, value) => { /* ... */ }}
/>
```

Virtualized via `@tanstack/react-virtual`. Supports `onEndReached` for infinite
scroll, `loading` + `skeletonRows`, and `emptyState`.

### Tooltip

`@kumix/ui/motion/tooltip` uses `@floating-ui/dom` for positioning and collision handling (`flip`, `shift`, `offset`). Wrap multiple tooltips with `TooltipProvider` for shared timing.

```tsx
import { Tooltip, TooltipProvider } from "@kumix/ui/motion/tooltip";

<TooltipProvider>
  <Tooltip content="Tooltip text" followCursor side="top">
    <button type="button">Hover me</button>
  </Tooltip>
</TooltipProvider>;
```

- `followCursor?: boolean`: Tooltip tracks cursor coordinates across the trigger element with spring smoothing. Automatically falls back to anchor positioning during keyboard focus navigation.
- `arrow?: boolean`: Draws an arrow pointing at the anchor.
- `anchorRef` / `anchorPoint`: Renders tooltips anchored to arbitrary DOM elements or coordinate points (e.g. data chart crosshairs/readouts).
- `TooltipProvider`: Context wrapper for shared timing (`enterDelay`, `exitDelay`, `warmWindow`). Multiple tooltips inside a provider share the warm window so hovering between them skips entrance delay.
- Grace area: When the pointer leaves a tooltip trigger toward the tooltip content, a safe corridor polygon (internal `tooltip/grace.ts`) prevents premature dismissal.
- Warm window: Hovering between adjacent tooltips within a 300ms window skips entrance delay.
- Dismiss on `Escape` key and dynamic `aria-describedby` linking for accessibility.

### Breadcrumb

`@kumix/ui/motion/breadcrumb` renders animated breadcrumbs with `LayoutGroup` and `AnimatePresence`.

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@kumix/ui/motion/breadcrumb";

<Breadcrumb maxItems={3} itemsBeforeCollapse={1} itemsAfterCollapse={1}>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Current</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>;
```

Middle items exceeding `maxItems` collapse automatically into a `BreadcrumbEllipsis` trigger backed by `MorphPopover`.

### Color selector

`@kumix/ui/motion/color-selector` renders an accessible radio-group swatch selector:

```tsx
import {
  ColorSelector,
  ColorSelectorLabel,
  ColorSelectorList,
  ColorSelectorItem,
} from "@kumix/ui/motion/color-selector";

<ColorSelector value={color} onValueChange={setColor}>
  <ColorSelectorLabel>Theme Color</ColorSelectorLabel>
  <ColorSelectorList>
    <ColorSelectorItem value="zinc" label="Zinc" color="#71717a" />
    <ColorSelectorItem value="blue" label="Blue" color="#3b82f6" />
  </ColorSelectorList>
</ColorSelector>;
```

- Built with semantic `fieldset`, `legend`, and hidden `input[type="radio"]` elements.
- Active swatch indicator ring glides smoothly using Motion `layoutId="active-swatch-ring"`.

### Dropdown menu

`@kumix/ui/motion/dropdown-menu` is the motion compound menu (not Base UI,
not `ui/dropdown-menu`). Same part names as shadcn, plus `sound`:

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@kumix/ui/motion/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent side="bottom" align="end">
    <DropdownMenuCheckboxItem checked={sort} onCheckedChange={setSort}>
      Sort
    </DropdownMenuCheckboxItem>
    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>…</DropdownMenuSubContent>
    </DropdownMenuSub>
  </DropdownMenuContent>
</DropdownMenu>;
```

Checkboxes/radios are controlled-or-uncontrolled; `DropdownMenuItem` takes
`disabled`. Keyboard model: arrows move between
enabled items, Enter/Space activates, Right/Left opens/closes submenus, Escape
closes only the innermost open level.

## Base UI composition

- Use `render={<Button />}` or the documented `render` prop, not `asChild`.
- Do not manually clone children to merge props; Base UI handles refs, classes,
  events, and behavior through its render composition.
- Guard nullable Select, Combobox, Tabs, and related value callbacks before
  assigning strict state.
- Checkbox values may be indeterminate. Convert with `!!value` only when domain
  state is strictly boolean.
- For checkable multi-select menu items, prevent selection close when the
  package example/API requires it and update state through `onCheckedChange`.
- Preserve Base UI callback detail arguments when building adapters.

## Fields and forms

- `Field` has `role="group"`; it does not control form state.
- `FieldLabel` is semantic. `FieldTitle` is visual text only.
- `FieldError` renders `role="alert"`, deduplicates errors, and renders nothing
  without messages; wire `aria-describedby` explicitly when needed.
- `NumberFieldGroup`, input, controls, and scrub area must be descendants of
  `NumberField`; the scrub area requires a label.

React Hook Form pattern:

```tsx
<Controller
  control={form.control}
  name="email"
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
      <Input
        {...field}
        id={field.name}
        aria-invalid={fieldState.invalid}
        value={field.value ?? ""}
      />
      <FieldError errors={[fieldState.error]} />
    </Field>
  )}
/>;
```

## Overlays

- `DialogContent`, `SheetContent`, `DrawerContent`, and `AlertDialogContent`
  already create their portal/overlay structure.
- Popover, Select, Combobox, Menu, and Tooltip content wrappers already create
  portals and positioners; pass side/alignment options to the wrapper.
- Overlay titles are mandatory for accessibility. Use `sr-only`, not omission.
- `DrawerContent` must be nested under `Drawer`.
- `motion/drawer` and `motion/bottom-sheet` render in place (no portal), so they
  trap focus themselves via `useFocusTrap`: focus moves in on open, Tab cycles
  inside, Escape closes, focus returns to the opener. Stacked traps (sheet over
  drawer) — the innermost wins. Give the panel `tabIndex={-1}` when it may hold
  nothing focusable.
- `motion/select` / `motion/select-morph` get keyboard navigation from
  `useListbox` (arrows, Home/End, 500ms typeahead); on close, focus held inside
  the panel returns to the trigger.

## Data Grid

DataGrid wraps TanStack Table v9; it does not accept raw `data` and `columns`.

### v9 migration

v9 renamed APIs from v8. Key changes:

- `useReactTable` → `useTable`
- Feature registration via `tableFeatures()` bundle (not implicit)
- `table.getState()` → `table.state`
- `columnSizingInfo` → `columnResizing`
- Pinning `"left"`/`"right"` → `"start"`/`"end"`
- `getLeftVisibleCells()` → `getStartVisibleCells()`
- `getRightVisibleCells()` → `getEndVisibleCells()`
- `sortingFn` naming changes (`sortFn_basic`, `sortFn_text`)
- `Subscribe` component for React Compiler compatibility

### Setup

Use `dataGridFeatures` from the data-grid module, then pass it to `useTable`:

```tsx
import { useTable } from "@tanstack/react-table"
import {
  DataGrid,
  DataGridTable,
  DataGridPagination,
  dataGridFeatures,
  type DataGridColumnMeta,
} from "@kumix/ui/reui/data-grid/data-grid"

const table = useTable({
  features: dataGridFeatures,
  data,
  columns,
  getCoreRowModel: getCoreRowModel(),
})

<DataGrid table={table} recordCount={totalCount}>
  <DataGridTable />
  <DataGridPagination />
</DataGrid>
```

### Rules

- A caller-created `Table` instance and `recordCount` are required.
- All DataGrid subcomponents must be descendants of `DataGrid`.
- `recordCount` is global/server count, not necessarily current page length.
- Visual layout flags do not enable TanStack features; configure matching
  state, handlers, and capability options on the table/columns.
- Use documented `DataGridColumnMeta` such as `headerTitle`, `headerClassName`,
  `cellClassName`, `skeleton`, `expandedContent`, `autoSize`, `cellEdit`, and
  `fillWidth`.
- Interactive controls inside clickable rows must stop propagation.
- Column DnD requires controlled `columnOrder`; row DnD IDs must match row IDs.
- For React Compiler, selection checkboxes use `Subscribe` from
  `@tanstack/react-table` to track state atoms.

### Cell selection and spreadsheet editing

Opt-in via `tableLayout.cellSelection` (plus `cellSelectionMode`: `"single"` |
`"range"`, default `range`; `cellEditMode`: `"click"` | `"dblclick"`;
`cellFillHandle` for the fill handle). The grid owns selection/editor state;
data writes flow only through consumer callbacks:

- `onCellsChange(details)` — the single write path. `details.changes` is
  `Map<rowId, Map<columnId, { value, source }>>` where `source` is
  `"paste" | "fill" | "clear" | "cut" | "edit"`. Cell-level
  `details.rejected` (read-only / failed parse) is informational only — apply
  or ignore, but never mutate rows the consumer did not send through writes.
- Column writability is `meta.cellEdit` (`editable` boolean or per-row fn,
  `parse(raw, row)` returns typed value or `undefined` to reject, `format`,
  `clearValue`). `parse` returning `undefined` rejects that cell into
  `rejected`. Without `parse`, the raw clipboard string passes through
  unchanged (deliberate non-coercion).
- `meta.cellEdit.control: "text" | "textarea"` opts into the built-in editor
  overlay (opened by Enter/F2/typing/double-click). Without `control`, editing
  stays consumer-owned via `onCellEditRequest`.
- Clipboard: copy/cut emit TSV honoring `format`; paste tiles the block
  (1×1 fills region, exact multiples repeat, oversize pastes once and
  clamps). `onCellsCopy` observes after the clipboard write.
- `onCellSelectionChange(snapshot)` reports resolved regions; render
  `DataGridSelectionBar` (descendant of `DataGrid`) for a floating
  selection-count chip; `DataGridCellSelection` (from
  `@kumix/ui/reui/data-grid/data-grid-cell-selection`) mounts the headless
  keyboard/pointer controller — required for cell selection to work; mount
  once inside `<DataGrid>`, next to the table; props `apiRef` (imperative
  `focusCell`/`clearSelection`/`scrollToCell`), `clipboard`, `keyboard`.
- Status row/cell chrome: `getRowStatus` (`"new" | "dirty" | "deleted"`) and
  `getCellStatus` (`"dirty" | "invalid"`) drive tints and the edited-cell
  corner mark.
- Undo aid: `invertDataGridCellsChange(previousDetails, rows)` inverts a
  previously applied `onCellsChange` batch.

### i18n

Two layers:

1. **App-wide** — wrap once in `LocaleProvider` from `@kumix/ui/lib/i18n`:
   `locale` (BCP 47) drives `Intl.NumberFormat` for every number interpolated
   into a message; `messages` maps component namespace → translated keys
   (e.g. `{ crash: { start: "Starten" } }`) and falls back to each component's
   English defaults. `{name}` placeholders; no plural forms — write messages
   that read correctly for any count.
2. **Per instance** — pass `labels={{ start: "Spin" }}` on any component with
   user-visible strings; overrides the provider, same fallback after that.

Every translatable component exports its dictionary next to it (e.g.
`crashMessages` from `@kumix/ui/motion/crash`) — use `typeof` keys as the
override type.

DataGrid keeps its own `i18n={{ labels: {...} }}` prop
(`sortAscending`, `rowCreate`, `paginationInfo`, etc.). Merge is
shallow per section — replacing `labels` keeps defaults for the rest; label
functions are replaced wholesale, never merged. Ship no grid copy via
hard-coded text.

### Column virtualization and fill width

- `columnVirtualizerOptions={{ enabled: true, overscan }}` on
  `DataGridTableVirtual` (opt-in; row virtualization stays independent).
- Under `columnsResizable`, exactly one `meta.fillWidth: true` column absorbs
  free viewport space (replaces the filler strip). A `meta.autoSize` column
  absorbs free space via reflow commits, which starves `fillWidth` to 0 —
  don't expect the two mechanisms to share space.

### Quick-create row

`onRowCreate` on `DataGrid` renders a full-width "Add row" affordance row
after body rows (label via i18n `rowCreate`). The grid never inserts data —
the callback owns appending the draft row to consumer state.

## Kanban and Sortable

- Kanban is controlled: `value` is `Record<string, T[]>`; apply every
  `onValueChange`; `getItemValue` must return globally unique strings.
- Item IDs must not collide with column IDs.
- Required nesting is Kanban, Board, Column, ColumnContent, then Item.
- `KanbanColumnContent.value` must match a root column key.
- Preserve a documented overlay so drag previews work.
- Sortable is for one collection; use Kanban for multi-column movement.

## Filters

- Import from `@kumix/ui/reui/filters/filters` (the suite is a `filters/*`
  directory; the old flat `reui/filters` module is gone).
- Queries are controlled groups of rules. Build with `createFilterRule` and
  `createFilterGroup` (`filters-query`); a whole query is always a group, so
  flat and nested are one code path.
- Build ids with `createFilterIdFactory(seed)` (deterministic, hydration-safe).
  The old `createFilter` used `Date.now()`/`Math.random()` and is removed.
- Use machine operators (`is_not`, `is_any_of`, `not_empty`, `starts_with`),
  not display labels. `empty` and `not_empty` use `values: []`.
- Unknown field keys do not render. Static options filter client-side;
  `loadOptions` owns async query filtering. Keep field objects stable so
  internal option label caching is shared.
- Nested/grouped editing, DnD reordering, and date editors live in
  `FiltersAdvanced` (`filters-advanced`); flat bar is `Filters`/`FiltersRow`.

## Date Selector

- `DateSelectorValue` is structured, not a raw `Date`.
- Different periods use different fields; inspect the exported type before
  transforming values.
- Clearing emits a value object with cleared optional fields rather than `null`.

## Event Calendar and Gantt

- Use real `Date` objects, not ISO strings.
- Time spans are half-open: start inclusive and end exclusive.
- All-day boundaries must be midnight in the configured display time zone.
- Controlled props require the parent to feed callback values back.
- `onEventUpdate` may reject with `false`, accept with `true`/`undefined`, or
  return an adjustment object.
- Compose Event Calendar with its Nav and Content descendants.
- Compose Gantt with its Nav and View descendants.
- Roots need an explicit stable height.
- Gantt resource reorder is consumer-controlled; schedule drag remains within
  its resource row.

## Tree

- Tree renders an `@headless-tree/core` instance; it does not accept plain data.
- Pass each `ItemInstance` to `TreeItem` and put `TreeItemLabel` inside it.
- Tree DnD helpers require Tree context.

## Alerts and badges

Use ReUI variants by default:

```tsx
import { Alert, AlertDescription, AlertTitle } from "@kumix/ui/reui/alert"
import { Badge } from "@kumix/ui/reui/badge"

<Alert variant="success">
  <AlertTitle>Saved</AlertTitle>
  <AlertDescription>The settings are active.</AlertDescription>
</Alert>

<Badge variant="success-light" size="sm">Active</Badge>
```

Read package source before choosing a variant. Do not infer variant names from
raw semantic colors.

When migrating from Shadcn Alert/Badge, compare the complete prop surface
before changing the import. Current important Badge difference: Shadcn `ghost`
and `link` are not ReUI variants; ReUI adds status, `-light`, `-outline`, `size`,
and `radius` variants. Map intent to a documented ReUI variant and let
TypeScript expose any remaining incompatibility. Never silence the migration
with `as any`.

## AI Agent components (beUI)

Agent components (`components/agents/`) are beUI AI interaction components for
LLM/agent UI. They use `motion/react` for animations and `shiki` for code
highlighting. Read source with `kumix-ui_read_component_code` before use.

### Prompt input

```tsx
import { PromptInput } from "@kumix/ui/agents/prompt-input";

<PromptInput onSubmit={handleSubmit} loading={isSending}>
  <PromptInputTextarea placeholder="Ask anything..." />
  <PromptInputToolbar>
    <PromptInputModelIndicator model="gpt-4o" />
    <PromptInputSubmit />
  </PromptInputToolbar>
</PromptInput>;
```

Auto-resizing textarea. `loading` disables submit and shows a spinner.

### Messages

```tsx
import { Message, MessageContent } from "@kumix/ui/agents/message";

<Message role="assistant">
  <MessageAvatar src="/bot.png" />
  <MessageContent>Here is your answer...</MessageContent>
</Message>;
```

For auto-scrolling message lists, use `MessageScroller` which pauses on
user scroll-up and resumes when a new message arrives. Requires `@shadcn/react`.

### Streaming response

```tsx
import { StreamingResponse } from "@kumix/ui/agents/streaming-response";

<StreamingResponse content={streamedText} isStreaming={true} />;
```

Renders partial text with a blinking cursor while `isStreaming` is true.

### Code block

```tsx
import { CodeBlock } from "@kumix/ui/agents/code-block";

<CodeBlock code={snippet} language="typescript" />;
```

Syntax highlighting via Shiki. Copy button included. Requires `shiki` peer dep.

### Tool approval and result

```tsx
import { ToolApproval } from "@kumix/ui/agents/tool-approval"
import { ToolResult } from "@kumix/ui/agents/tool-result"

<ToolApproval
  toolName="delete_file"
  args={{ path: "/src/old.ts" }}
  onApprove={handleApprove}
  onReject={handleReject}
/>

<ToolResult name="search" output={results} />
```

### Agent activity

```tsx
import { AgentActivity } from "@kumix/ui/agents/agent-activity";

<AgentActivity items={steps} status="working" activeLabel="Analyzing repository..." />;
```

Streaming activity feed. `status` transitions from `"working"` to
`"complete"`; collapses when complete if `collapseOnComplete` is set.

### Approval card

```tsx
import { ApprovalCard } from "@kumix/ui/agents/approval-card"

<ApprovalCard
  title="Review deployment"
  questions={[{ id: "env", title: "Environment?", options: [...] }]}
  onApprove={deploy}
  onReject={cancel}
/>
```

Multi-step approval flow with single/multiple choice and custom input.

### Context meter, voice note, resource sidebar

```tsx
import { ContextMeter } from "@kumix/ui/agents/context-meter"
import { VoiceNote } from "@kumix/ui/agents/voice-note"
import { AISidebar } from "@kumix/ui/agents/ai-sidebar"

<ContextMeter segments={[{ key: "system", label: "System prompt", tokens: 900 }, …]} limit={200_000} onCompact={compact} />
<VoiceNote level={level} onRecordStart={start} onSend={(ms) => send(ms)} onDiscard={reset} />
<AISidebar items={tree} onItemsChange={setTree} onMove={moveOnServer} activeId={id} onActiveChange={setId} />
```

- `ContextMeter`: `warnAt` (0.8) / `dangerAt` (0.95) tint; `onCompact` +
  `compacting` show a Compact button. The app owns token counts.
- `VoiceNote`: recording is app-owned — start it in `onRecordStart`, feed
  `level` (0–1, may be a `MotionValue`) for the waveform; `onSend(durationMs)`.
- `AISidebar`: file/folder/project tree with optimistic drag-move and inline
  rename — resolve `onMove`/`onRename` to keep, reject to roll back.
- `ClipResizeFrame` (`agents/clip-resize-frame`): wrap growing/shrinking card
  content (`axis`, `edge`) so the border glides instead of jumping.
- `IconSwap` (`agents/icon-swap`): keyed `id` crossfades status icons.
