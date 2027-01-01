# @kumix/mcp

Private MCP server for exploring **`@kumix/ui`** (and other `@kumix/*` workspace packages): metadata, source, and usage hints.

## What it indexes

Scans `packages/**/package.json` at runtime (skips `@kumix/mcp`, `node_modules`, `dist`).

| Package     | Layout                                                                                                                                                                                                                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@kumix/ui` | `src/components/ui` (shadcn), `src/components/reui` (ReUI), `src/components/motion` (beUI), `src/components/agents` (beUI AI), `src/components/charts` (charts), `src/components/custom` (hand-written), `src/hooks`, `src/lib`, CSS |

**Categories** on each component entry:

| `category` | Source                                                 | Docs / previews                                                  |
| ---------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| `ui`       | shadcn/ui base-nova                                    | [ui.shadcn.com](https://ui.shadcn.com/docs/components)           |
| `reui`     | ReUI registry                                          | [reui.io/docs](https://reui.io/docs)                             |
| `motion`   | beUI registry (Motion)                                 | [beui.dev/components/motion](https://beui.dev/components/motion) |
| `agents`   | beUI registry (AI/chat)                                | [beui.dev/components/agents](https://beui.dev/components/agents) |
| `charts`   | Charts & visual representations                        | package README                                                   |
| `custom`   | hand-written components                                | package README                                                   |
| `hooks`    | package hooks                                          | package README                                                   |
| `lib`      | shared utilities                                       | package README                                                   |
| `other`    | anything outside the dirs above (e.g. CSS, root files) | —                                                                |

**Import paths** (per-file, no barrel):

```ts
@kumix/ui/ui/button
@kumix/ui/reui/kanban
@kumix/ui/motion/tilt-card
@kumix/ui/motion/liquid-action-menu
@kumix/ui/motion/animated-toast-stack
@kumix/ui/custom/toast
@kumix/ui/charts/treemap
@kumix/ui/agents/prompt-input
@kumix/ui/custom/confirm-dialog
@kumix/ui/hooks/use-mobile
@kumix/ui/lib/ease
@kumix/ui/lib/i18n
@kumix/ui/css
@kumix/ui/theme
```

Same names can exist in multiple categories (e.g. `alert`, `badge`, `checkbox`, `code-block`, `table`). `find_component` and `get_usage_example` return **all** matches (`matches[]` + `importPath` per entry).

`importPath` follows the package export map: `dir/index.tsx` → `@kumix/ui/<group>/<dir>`. Internal `.ts` parts under `components/` (`context.ts`, `model.ts`, …) are not tsdown entries — their `importPath` is the entry component that bundles them, or `""` when there is none.

Pair `Toaster` with `toast` from `motion/animated-toast-stack`, or `ToastContainer` with `toastSuccess` and the other helpers from `custom/toast`. These queues are separate.

## Setup

```bash
cd packages/mcp
bun run build
# optional: smoke-check the binary
bun run test
```

## MCP client

```json
{
  "mcpServers": {
    "Kumix UI": {
      "command": "node",
      "args": ["/absolute/path/to/ui/packages/mcp/dist/index.js"],
      "cwd": "/absolute/path/to/ui"
    }
  }
}
```

## Tools

| Tool                  | Purpose                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `list_packages`       | Indexed packages + category counts for `@kumix/ui`                                                                        |
| `get_package_info`    | Exports, peers, sample imports, doc links                                                                                 |
| `find_component`      | Search by name/path; filter `ui` \| `reui` \| `motion` \| `agents` \| `charts` \| `custom` \| `hooks` \| `lib` \| `other` |
| `read_component_code` | Read `src/`-relative file; returns `importPath`                                                                           |
| `get_usage_example`   | Per-file import snippet + package README                                                                                  |

### ReUI and hook discovery

Search by module name, not by exported symbol. Generated examples infer names from filenames and may omit required props or providers. Use `read_component_code` to verify named exports and prop types. The package README returned by `get_usage_example` describes the workspace version, which can be newer than the installed package.

- `data-grid-table` exports `createDataGridSelectColumn`. Read `data-grid` for pinning options and accessible names.
- `filters/filters.tsx` exports `FiltersAdvanced`, `pruneIncompleteFilterRules` and `collectFilterIssues`. Pruning does not validate values.
- `kanban` exports `useKanbanActiveId` and `useKanbanIsOverlay`. The shared `use-landing.ts` file is internal.
- Inspect `phone-input` and `signature-pad` for localization props, and `use-copy-to-clipboard` for `onError` and `isError`.

### Examples

```text
find_component  component_name=button  package_filter=ui
find_component  component_name=code-block  package_filter=ui
find_component  component_name=trace  package_filter=ui
find_component  component_name=use-focus-trap  package_filter=hooks
find_component  component_name=use-listbox  package_filter=hooks
find_component  component_name=use-highlighted-code  package_filter=hooks
find_component  component_name=data-grid  package_filter=reui
find_component  component_name=data-grid-table  package_filter=reui
find_component  component_name=use-copy-to-clipboard  package_filter=hooks
find_component  component_name=signature-pad  package_filter=reui
read_component_code  package_name=@kumix/ui  component_path=components/reui/filters/filters.tsx
find_component  component_name=code-block  package_filter=reui
find_component  component_name=multi-select  package_filter=motion
find_component  component_name=particle-morph  package_filter=motion
find_component  component_name=split-flap  package_filter=motion
find_component  component_name=volvelle  package_filter=motion
find_component  component_name=dot-histogram  package_filter=charts
find_component  component_name=breadcrumb  package_filter=motion
find_component  component_name=color-selector  package_filter=motion
find_component  component_name=color-picker  package_filter=motion
find_component  component_name=color-picker  package_filter=reui
find_component  component_name=morphing-search-chips  package_filter=motion
find_component  component_name=slide-game  package_filter=motion
find_component  component_name=bookshelf  package_filter=motion
find_component  component_name=before-after-slider  package_filter=motion
find_component  component_name=dropdown-menu  package_filter=motion
find_component  component_name=crash  package_filter=motion
find_component  component_name=i18n  package_filter=lib
find_component  component_name=book-sounds  package_filter=lib
find_component  component_name=card  package_filter=motion
find_component  component_name=emoji-picker  package_filter=reui
find_component  component_name=file-type  package_filter=reui
find_component  component_name=candlestick-chart  package_filter=charts
find_component  component_name=donut-chart  package_filter=charts
find_component  component_name=prompt-input  package_filter=agents
find_component  component_name=treemap  package_filter=charts
read_component_code  package_name=@kumix/ui  component_path=components/ui/button.tsx
read_component_code  package_name=@kumix/ui  component_path=components/ui/code-block.tsx
read_component_code  package_name=@kumix/ui  component_path=components/ui/trace.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/code-block/code-block.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/data-grid/data-grid.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/data-grid/data-grid-table.tsx
read_component_code  package_name=@kumix/ui  component_path=components/motion/multi-select/index.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/kanban.tsx
read_component_code  package_name=@kumix/ui  component_path=components/motion/tilt-card.tsx
read_component_code  package_name=@kumix/ui  component_path=components/agents/prompt-input.tsx
read_component_code  package_name=@kumix/ui  component_path=components/motion/card.tsx
read_component_code  package_name=@kumix/ui  component_path=components/motion/color-picker.tsx
read_component_code  package_name=@kumix/ui  component_path=components/motion/morphing-search-chips.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/color-picker.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/emoji-picker.tsx
read_component_code  package_name=@kumix/ui  component_path=components/reui/file-type.tsx
read_component_code  package_name=@kumix/ui  component_path=components/charts/candlestick-chart.tsx
read_component_code  package_name=@kumix/ui  component_path=components/charts/donut-chart.tsx
read_component_code  package_name=@kumix/ui  component_path=components/charts/treemap.tsx
read_component_code  package_name=@kumix/ui  component_path=components/charts/dot-histogram.tsx
read_component_code  package_name=@kumix/ui  component_path=components/custom/confirm-dialog.tsx
read_component_code  package_name=@kumix/ui  component_path=lib/ease.ts
get_usage_example  package_name=@kumix/ui  component_name=kanban
```

## Dev

```bash
bun run dev      # bun src/index.ts
bun run build    # tsc → dist/
bun run types:check
```

Private package (Changesets `ignore`). Not published to npm.
