import assert from "node:assert/strict";

for (const [path, name] of Object.entries({
  "charts/dot-histogram": "DotHistogram",
  "motion/particle-morph": "ParticleMorph",
  "motion/split-flap": "SplitFlap",
  "motion/volvelle": "Volvelle",
  "hooks/use-hydrated": "useHydratedReducedMotion",
  "lib/ease": "SPRING_BOUNCE",
  "reui/data-grid/data-grid-table": "DataGridTable",
  "reui/filters/filters": "Filters",
})) {
  const entry = await import(`@kumix/ui/${path}`);
  assert.ok(entry[name], `${path} must export ${name}`);
}
