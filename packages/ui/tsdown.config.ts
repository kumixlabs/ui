import { globSync } from "node:fs";
import { sep } from "node:path";

import { defineConfig } from "tsdown";

import pkg from "./package.json" with { type: "json" };

// `dir/index.tsx` entries build to `dist/components/<group>/<dir>.js` (not `<dir>/index.js`)
// so the documented `@kumix/ui/<group>/<dir>` resolves through the `./*` export.
const indexEntries: Record<string, string> = Object.fromEntries(
  globSync("src/components/**/index.tsx").map((f) => {
    const p = f.split(sep).join("/");
    return [`components/${p.slice("src/components/".length, -"/index.tsx".length)}`, `./${p}`];
  }),
);

export default defineConfig({
  clean: false,
  dts: true,
  publint: true,
  deps: {
    neverBundle: [
      ...Object.keys(pkg.dependencies || {}),
      ...Object.keys(pkg.peerDependencies || {}),
      "lucide-react",
      "react",
      "react-dom",
    ],
  },
  entry: [
    "./src/hooks/**/*.ts",
    "./src/lib/**/*.ts",
    "./src/lib/**/*.tsx",
    "./src/components/**/*.tsx",
    "!./src/components/**/index.tsx",
    indexEntries,
  ],
  format: "esm",
  target: "ES2022",
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
  attw: { profile: "esm-only" },
});
