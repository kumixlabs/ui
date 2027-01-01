// bun build packages/ui/scripts/check-reui.tsx --target browser --minify-identifiers --outdir node_modules/.reui-check
// Load check-reui.js in an empty HTML body. The page title reports the result.
import { useState } from "react";
import { useTable } from "@tanstack/react-table";
import { createRoot } from "react-dom/client";

import { DataGrid, dataGridFeatures } from "../src/components/reui/data-grid/data-grid";
import { DataGridColumnHeader } from "../src/components/reui/data-grid/data-grid-column-header";
import { DataGridPagination } from "../src/components/reui/data-grid/data-grid-pagination";
import { createDataGridSelectColumn } from "../src/components/reui/data-grid/data-grid-table";
import { SignaturePad, SignaturePadPreview } from "../src/components/reui/signature-pad";

const data = [{ name: "A" }];
function Grid({ side, explicit = false }: { side: "left" | "right"; explicit?: boolean }) {
  const [loading, setLoading] = useState(false);
  const table = useTable({
    features: dataGridFeatures,
    data,
    columns: [createDataGridSelectColumn({ pinned: side }), { accessorKey: "name" }],
    initialState: explicit ? { columnPinning: { start: [], end: [] } } : undefined,
  });
  const column = table.getColumn("select")!;
  return (
    <section>
      <output>{String(column.getIsPinned())}</output>
      <DataGrid
        table={table}
        tableLayout={{ columnsPinnable: true }}
        recordCount={1}
        isLoading={loading}
      >
        {!explicit && side === "left" && (
          <>
            <button type="button" id="unpin" onClick={() => column.pin(false)}>
              Unpin
            </button>
            <button type="button" id="load" onClick={() => setLoading(!loading)}>
              Load
            </button>
            <DataGridColumnHeader column={table.getColumn("name")!} title="Name" />
            <DataGridPagination />
          </>
        )}
      </DataGrid>
    </section>
  );
}
createRoot(document.body.appendChild(document.createElement("main"))).render(
  <>
    <Grid side="left" />
    <Grid side="right" />
    <Grid side="left" explicit />
    <SignaturePad labels={{ image: "Tanda tangan" }}>
      <SignaturePadPreview strokes={[{ points: [[1, 2, 3]] }]} />
    </SignaturePad>
  </>,
);

const pause = () => new Promise((resolve) => setTimeout(resolve, 180));
function assert(ok: boolean, reason: string) {
  if (!ok) throw new Error(reason);
}
async function check() {
  await pause();
  const pins = () =>
    Array.from(document.querySelectorAll("section output"), (el) => el.textContent).join(",");
  assert(pins() === "start,end,false", `Pinning: ${pins()}`);
  assert(!!document.querySelector('svg[aria-label="Tanda tangan"]'), "Preview label");
  document.getElementById("unpin")?.click();
  await pause();
  assert(pins() === "false,end,false", "Unpin");
  for (const selector of ['[aria-haspopup="menu"]', '[role="combobox"]']) {
    const trigger = document.querySelector<HTMLElement>(`section ${selector}`)!;
    trigger.focus();
    trigger.click();
    await pause();
    assert(trigger.getAttribute("aria-expanded") === "true", `Open ${selector}`);
    for (const loading of [true, false]) {
      document.getElementById("load")?.click();
      await pause();
      if (loading) trigger.click();
      await pause();
      assert(trigger.getAttribute("aria-expanded") !== "true", `Close ${selector}`);
    }
  }
  document.title = "PASS";
}
void check().catch((error) => {
  document.title = String(error);
});
