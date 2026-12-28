---
"@kumix/ui": minor
---

Add `DotHistogram` to Charts and `ParticleMorph`, `SplitFlap` and `Volvelle` to Motion. Export `useHydratedReducedMotion` from `hooks/use-hydrated`, `SPRING_BOUNCE` from `lib/ease`, and `markdownCodeProps` and `markdownFences` from `reui/code-block/code-block`.

Fix Event Calendar placement across daylight saving transitions. Keep the selected file when `useFileUpload` rejects a replacement in single-file mode.

**Breaking changes:** The `reui/data-grid/` modules `data-grid-cell-selection`, `data-grid-column-filter`, `data-grid-column-visibility`, `data-grid-table-dnd`, `data-grid-table-dnd-rows` and `data-grid-table-virtual` have been removed. Use `DataGridTable` from `@kumix/ui/reui/data-grid/data-grid-table` for standard rows. Migrate editing, column controls, drag reordering and virtualization separately. Replace `reui/filters/filters-date` with a custom `field.editor` for dates.
