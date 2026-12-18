#!/usr/bin/env node

import { access, readFile } from "node:fs/promises";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { glob } from "glob";
import { z } from "zod";

const isTestMode = process.argv.includes("--test");

if (isTestMode) {
  console.log("✅ MCP server executable test passed");
  process.exit(0);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Repo root (three levels up from packages/mcp/dist|src).
const REPO_ROOT = resolve(__dirname, "..", "..", "..");

const SCAN_IGNORE = ["**/node_modules/**", "**/dist/**"];

let SERVER_VERSION = "0.0.0";
try {
  const pkgJsonPath = resolve(__dirname, "..", "package.json");
  const pkgJson = JSON.parse(await readFile(pkgJsonPath, "utf-8"));
  if (typeof pkgJson.version === "string") SERVER_VERSION = pkgJson.version;
} catch {
  // keep default
}

interface ComponentEntry {
  name: string;
  package: string;
  /** Path relative to package `src/` (posix). */
  path: string;
  /** Consumer import specifier, e.g. `@kumix/ui/ui/button`. Internal `.ts` parts under
   * `components/` are not tsdown entries: this is their entry component, or "" when none. */
  importPath: string;
  /** `ui` | `reui` | `motion` | `agents` | `charts` | `custom` | `hooks` | `lib` | `other` */
  category: "ui" | "reui" | "motion" | "agents" | "charts" | "custom" | "hooks" | "lib" | "other";
}

interface PackageInfo {
  name: string;
  version: string;
  description: string;
  main: string;
  exports: string[];
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  srcDir: string | null;
  packageDir: string;
  /** `src/`-relative posix paths of every `.ts`/`.tsx` in the package. */
  componentFiles: string[];
  categories: {
    ui: number;
    reui: number;
    motion: number;
    agents: number;
    charts: number;
    custom: number;
    hooks: number;
    lib: number;
    other: number;
  };
}

const packages = new Map<string, PackageInfo>();
/** Lowercase component basename → entries (may be multiple: ui/alert + reui/alert). */
const components = new Map<string, ComponentEntry[]>();

function categorize(relativePath: string): ComponentEntry["category"] {
  const p = relativePath.replace(/\\/g, "/");
  if (p.startsWith("components/ui/") || p === "components/ui") return "ui";
  if (p.startsWith("components/reui/") || p === "components/reui") return "reui";
  if (p.startsWith("components/motion/") || p === "components/motion") return "motion";
  if (p.startsWith("components/agents/") || p === "components/agents") return "agents";
  if (p.startsWith("components/charts/") || p === "components/charts") return "charts";
  if (p.startsWith("components/custom/") || p === "components/custom") return "custom";
  if (p.startsWith("hooks/") || p === "hooks") return "hooks";
  if (p.startsWith("lib/") || p === "lib") return "lib";
  return "other";
}

/** Guess the exported symbol name from the file name (`index.tsx` → its dir). Internal `.ts` parts get a placeholder. */
function symbolOf(entry: Pick<ComponentEntry, "name" | "path" | "importPath">): string {
  const part = /\.ts$/.test(entry.path) && entry.name !== "index";
  const base = entry.name === "index" ? (entry.path.split("/").at(-2) ?? "index") : entry.name;
  return part
    ? `/* named exports of ${entry.name} */`
    : base
        .split("-")
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join("");
}

/** Map `src/` relative path → published import specifier (tsdown entries: `hooks/*.ts`, `lib/*`, `components/*.tsx`). */
function toImportPath(packageName: string, relativePath: string, files: string[]): string {
  const p = relativePath.replace(/\\/g, "/");
  if (p.endsWith(".tsx") || !p.startsWith("components/")) {
    // package.json: "./*" → dist/components/*, "./hooks/*", "./lib/*"; `dir/index.tsx` builds to `dir.js`
    return `${packageName}/${p
      .replace(/\.tsx?$/, "")
      .replace(/^components\//, "")
      .replace(/\/index$/, "")}`;
  }
  const dir = p.slice(0, p.lastIndexOf("/"));
  const parent = [`${dir}.tsx`, `${dir}/index.tsx`].find((f) => files.includes(f));
  return parent ? toImportPath(packageName, parent, files) : "";
}

function matchesCategoryFilter(entry: ComponentEntry, filter: string): boolean {
  const f = filter.toLowerCase();
  if (entry.category === f) return true;
  if (entry.package.includes(filter)) return true;
  if (entry.path.toLowerCase().includes(f)) return true;
  return false;
}

class KumixUiMCPServer {
  private async loadPackageInfo(): Promise<void> {
    packages.clear();
    components.clear();

    try {
      const packageDirs = await glob("packages/**/package.json", {
        cwd: REPO_ROOT,
        windowsPathsNoEscape: true,
        ignore: SCAN_IGNORE,
      });

      for (const relativePackageDir of packageDirs.map((p) => dirname(p))) {
        const packageDir = resolve(REPO_ROOT, relativePackageDir);
        const packageJsonPath = join(packageDir, "package.json");

        try {
          await access(packageJsonPath);
          const packageJson = JSON.parse(await readFile(packageJsonPath, "utf-8"));

          if (!packageJson.name?.startsWith("@kumix/") || packageJson.name === "@kumix/mcp") {
            continue;
          }

          const srcDir = join(packageDir, "src");
          let componentFiles: string[] = [];
          let hasSrcDir = false;
          const categories = {
            ui: 0,
            reui: 0,
            motion: 0,
            agents: 0,
            charts: 0,
            custom: 0,
            hooks: 0,
            lib: 0,
            other: 0,
          };

          try {
            await access(srcDir);
            hasSrcDir = true;

            const relativeSrc = relative(REPO_ROOT, srcDir).replace(/\\/g, "/");
            const componentFileRel = await glob(`${relativeSrc}/**/*.{ts,tsx}`, {
              cwd: REPO_ROOT,
              windowsPathsNoEscape: true,
              ignore: [
                "**/*.test.ts",
                "**/*.test.tsx",
                "**/*.d.ts",
                "**/*.css.d.ts",
                ...SCAN_IGNORE,
              ],
            });
            componentFiles = componentFileRel.map((p) =>
              p.replace(/\\/g, "/").slice(`${relativeSrc}/`.length),
            );
          } catch (error) {
            console.error(`[mcp] no src/ in ${packageJson.name}:`, error);
            hasSrcDir = false;
          }

          const exportEntries = Object.keys(packageJson.exports || {})
            .filter((key) => key !== "./package.json")
            .map((key) => key.replace(/^\.\//, ""));

          if (hasSrcDir) {
            for (const componentFile of componentFiles) {
              const componentName = basename(componentFile, extname(componentFile));
              const relativePath = componentFile;
              const category = categorize(relativePath);
              categories[category] += 1;

              const entry: ComponentEntry = {
                name: componentName,
                package: packageJson.name,
                path: relativePath,
                importPath: toImportPath(packageJson.name, relativePath, componentFiles),
                category,
              };

              const key = componentName.toLowerCase();
              const list = components.get(key) ?? [];
              list.push(entry);
              components.set(key, list);
            }
          }

          packages.set(packageJson.name, {
            name: packageJson.name,
            version: packageJson.version,
            description: packageJson.description,
            main: packageJson.main,
            exports: exportEntries,
            dependencies: packageJson.dependencies || {},
            peerDependencies: packageJson.peerDependencies || {},
            devDependencies: packageJson.devDependencies || {},
            srcDir: hasSrcDir ? srcDir : null,
            packageDir,
            componentFiles,
            categories,
          });
        } catch (error) {
          console.error(`[mcp] failed to read ${packageJsonPath}:`, error);
        }
      }
    } catch (error) {
      console.error("Error loading package info:", error);
    }
  }

  async listPackages() {
    if (packages.size === 0) {
      await this.loadPackageInfo();
    }

    const allPackages = Array.from(packages.values());

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              packages: allPackages.map((pkg) => ({
                name: pkg.name,
                version: pkg.version,
                description: pkg.description,
                exports: pkg.exports,
                categories: pkg.categories,
                componentCount:
                  pkg.categories.ui +
                  pkg.categories.reui +
                  pkg.categories.motion +
                  pkg.categories.agents +
                  pkg.categories.charts +
                  pkg.categories.custom +
                  pkg.categories.hooks +
                  pkg.categories.lib +
                  pkg.categories.other,
              })),
              total: allPackages.length,
              notes: {
                "@kumix/ui": {
                  ui: "shadcn/ui (Base UI, base-nova) — https://ui.shadcn.com/",
                  reui: "ReUI registry — https://reui.io/",
                  motion: "beUI registry (Motion-based animated components) — https://beui.dev/",
                  agents: "beUI registry (AI agent / chat components) — https://beui.dev/",
                  charts:
                    "Charts & visual representations — bump, treemap, heatmap, orderbook, etc.",
                  imports:
                    "Per-file: @kumix/ui/ui/button, @kumix/ui/reui/kanban, @kumix/ui/motion/tilt-card, @kumix/ui/charts/treemap, @kumix/ui/agents/prompt-input, @kumix/ui/hooks/use-mobile, @kumix/ui/lib/ease, @kumix/ui/lib/i18n",
                  css: ["@kumix/ui/css", "@kumix/ui/theme"],
                },
              },
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  async getPackageInfo(packageName: string) {
    if (packages.size === 0) {
      await this.loadPackageInfo();
    }

    const pkg = packages.get(packageName);
    if (!pkg) {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                error: `Package ${packageName} not found`,
                availablePackages: Array.from(packages.keys()),
              },
              null,
              2,
            ),
          },
        ],
      };
    }

    const { packageDir, srcDir, componentFiles, ...safeInfo } = pkg;

    const sampleImports =
      packageName === "@kumix/ui"
        ? {
            shadcn: 'import { Button } from "@kumix/ui/ui/button"',
            shadcnCodeBlock:
              'import { CodeBlock, CodeBlockContent } from "@kumix/ui/ui/code-block"',
            shadcnTrace: 'import { Trace, TraceLine } from "@kumix/ui/ui/trace"',
            reui: 'import { Kanban } from "@kumix/ui/reui/kanban"',
            motion: 'import { TiltCard } from "@kumix/ui/motion/tilt-card"',
            multiSelect: 'import { MultiSelect } from "@kumix/ui/motion/multi-select"',
            liquidActionMenu:
              'import { LiquidActionMenu } from "@kumix/ui/motion/liquid-action-menu"',
            motionToast: 'import { Toaster, toast } from "@kumix/ui/motion/animated-toast-stack"',
            customToast: 'import { ToastContainer, toastSuccess } from "@kumix/ui/custom/toast"',
            charts: 'import { Treemap } from "@kumix/ui/charts/treemap"',
            agents: 'import { PromptInput } from "@kumix/ui/agents/prompt-input"',
            dataGrid: 'import { DataGrid } from "@kumix/ui/reui/data-grid/data-grid"',
            hooks: 'import { useIsMobile } from "@kumix/ui/hooks/use-mobile"',
            lib: 'import { ease } from "@kumix/ui/lib/ease"; import { LocaleProvider } from "@kumix/ui/lib/i18n"',
            css: 'import "@kumix/ui/css";\nimport "@kumix/ui/theme";',
            docs: {
              shadcn: "https://ui.shadcn.com/docs/components",
              reui: "https://reui.io/docs",
              motion: "https://beui.dev/components/motion",
              agents: "https://beui.dev/components/agents",
            },
          }
        : undefined;

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              ...safeInfo,
              sampleImports,
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  async findComponent(componentName: string, packageFilter?: string) {
    if (packages.size === 0) {
      await this.loadPackageInfo();
    }

    const query = componentName.toLowerCase();
    let matching: ComponentEntry[] = [];

    for (const [name, entries] of components) {
      if (name.includes(query)) {
        matching.push(...entries);
      } else {
        for (const entry of entries) {
          if (entry.path.toLowerCase().includes(query)) {
            matching.push(entry);
          }
        }
      }
    }

    // de-dupe by package+path
    const seen = new Set<string>();
    matching = matching.filter((e) => {
      const k = `${e.package}:${e.path}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    if (packageFilter) {
      matching = matching.filter((comp) => matchesCategoryFilter(comp, packageFilter));
    }

    matching.sort((a, b) => a.path.localeCompare(b.path));

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              components: matching,
              total: matching.length,
              hint: 'Use importPath for consumer imports ("" = internal .ts part, not exported). category: ui=shadcn, reui=ReUI, motion=beUI, agents=beUI AI, charts=Charts, custom=hand-written, hooks, lib.',
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  async readComponentCode(packageName: string, componentPath: string) {
    if (packages.size === 0) {
      await this.loadPackageInfo();
    }

    const pkg = packages.get(packageName);
    if (!pkg) {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: `Package ${packageName} not found` }, null, 2),
          },
        ],
      };
    }

    const baseDir = pkg.srcDir ?? pkg.packageDir;
    const baseRoot = resolve(baseDir);
    const resolvedPath = resolve(baseDir, componentPath);

    const allowedExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
    if (!allowedExtensions.has(extname(resolvedPath).toLowerCase())) {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                error: `Unsupported file type. Allowed extensions: ${[...allowedExtensions].join(", ")}`,
                package: packageName,
                requestedPath: componentPath,
              },
              null,
              2,
            ),
          },
        ],
      };
    }

    if (resolvedPath !== baseRoot && !resolvedPath.startsWith(`${baseRoot}${sep}`)) {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                error: `Component path escapes source directory: ${componentPath}`,
                package: packageName,
              },
              null,
              2,
            ),
          },
        ],
      };
    }

    try {
      await access(resolvedPath);
      const code = await readFile(resolvedPath, "utf-8");
      const relFromSrc = pkg.srcDir
        ? relative(pkg.srcDir, resolvedPath).replace(/\\/g, "/")
        : componentPath.replace(/\\/g, "/");

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                package: packageName,
                component: relFromSrc,
                importPath: toImportPath(packageName, relFromSrc, pkg.componentFiles),
                category: categorize(relFromSrc),
                code,
              },
              null,
              2,
            ),
          },
        ],
      };
    } catch (error) {
      console.error(`[mcp] read_component_code failed for ${packageName}/${componentPath}:`, error);
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                error: `Component file not found: ${componentPath}`,
                package: packageName,
                tip: "Pass path relative to src/, e.g. components/ui/button.tsx or components/reui/kanban.tsx",
              },
              null,
              2,
            ),
          },
        ],
      };
    }
  }

  async getUsageExample(packageName: string, componentName?: string) {
    if (packages.size === 0) {
      await this.loadPackageInfo();
    }

    const pkg = packages.get(packageName);
    if (!pkg) {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: `Package ${packageName} not found` }, null, 2),
          },
        ],
      };
    }

    let matches: ComponentEntry[] = [];
    if (componentName) {
      const q = componentName.toLowerCase();
      const exact = (components.get(q) ?? []).filter((h) => h.package === packageName);
      if (exact.length > 0) {
        matches = exact;
      } else {
        matches = Array.from(components.values())
          .flat()
          .filter(
            (h) =>
              h.package === packageName &&
              (h.path.toLowerCase().includes(q) || h.importPath.toLowerCase().includes(q)),
          );
      }
    }

    const matched = matches[0];

    const readmePath = pkg.srcDir
      ? join(pkg.srcDir, "..", "README.md")
      : join(pkg.packageDir, "README.md");

    let readme: string | null = null;
    try {
      await access(readmePath);
      readme = await readFile(readmePath, "utf-8");
    } catch (error) {
      console.error(`[mcp] no README for ${packageName}:`, error);
    }

    const example = this.generateUsageExample(packageName, matches, componentName);

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              package: packageName,
              component: componentName,
              match: matched
                ? {
                    path: matched.path,
                    importPath: matched.importPath,
                    category: matched.category,
                  }
                : null,
              matches: matches.map((m) => ({
                path: m.path,
                importPath: m.importPath,
                category: m.category,
              })),
              example,
              readme: readme,
              docs:
                packageName === "@kumix/ui"
                  ? {
                      shadcn: "https://ui.shadcn.com/docs/components",
                      reui: "https://reui.io/docs",
                      motion: "https://beui.dev/components/motion",
                      agents: "https://beui.dev/components/agents",
                    }
                  : undefined,
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  private generateUsageExample(
    packageName: string,
    matches: ComponentEntry[],
    componentName?: string,
  ): string {
    if (packageName === "@kumix/ui" && matches.length === 0 && !componentName) {
      return `// @kumix/ui — per-file imports (no barrel)
import { Button } from "@kumix/ui/ui/button";
import { Dialog, DialogContent } from "@kumix/ui/ui/dialog";
import { Kanban } from "@kumix/ui/reui/kanban";
import { DataGrid } from "@kumix/ui/reui/data-grid/data-grid";
import { MultiSelect } from "@kumix/ui/motion/multi-select";
import { TiltCard } from "@kumix/ui/motion/tilt-card";
import { useIsMobile } from "@kumix/ui/hooks/use-mobile";
import "@kumix/ui/css";
import "@kumix/ui/theme";

export function Example() {
  const isMobile = useIsMobile();
  return <Button>{isMobile ? "Mobile" : "Desktop"}</Button>;
}

// Previews: shadcn → https://ui.shadcn.com/docs/components
//           reui   → https://reui.io/docs
//           beUI   → https://beui.dev/components/motion
//           agents → https://beui.dev/components/agents`;
    }

    if (matches.length > 1) {
      const lines = matches.map((m) => {
        const symbol = symbolOf(m);
        return m.importPath
          ? `// ${m.category}: import { ${symbol} } from "${m.importPath}";`
          : `// ${m.category}: ${m.path} is an internal part (not exported)`;
      });
      return `// Multiple matches for "${componentName}" — pick category (ui=shadcn, reui=ReUI, motion=beUI, agents=beUI AI, charts=charts, custom):\n${lines.join("\n")}`;
    }

    const matched = matches[0];
    if (matched && !matched.importPath) {
      return `// ${matched.path} is an internal part (bundled into its entry, not importable).`;
    }
    if (matched) {
      if (matched.importPath === "@kumix/ui/motion/animated-toast-stack") {
        return `import { Toaster, toast } from "@kumix/ui/motion/animated-toast-stack";

// Mount <Toaster /> once. Its queue is separate from custom/toast.
export function Example() {
  return <>
    <Toaster />
    <button type="button" onClick={() => toast.success("Saved")}>Notify</button>
  </>;
}`;
      }
      if (matched.importPath === "@kumix/ui/custom/toast") {
        return `import { ToastContainer, toastSuccess } from "@kumix/ui/custom/toast";

// Mount <ToastContainer /> once. Its helpers do not publish to beUI Toaster.
export function Example() {
  return <>
    <ToastContainer defaultDuration={5000} />
    <button type="button" onClick={() => toastSuccess({ message: "Saved" })}>Notify</button>
  </>;
}`;
      }
      if (matched.importPath === "@kumix/ui/motion/liquid-action-menu") {
        return `import { LiquidActionMenu } from "@kumix/ui/motion/liquid-action-menu";

export function Example({ onEdit }: { onEdit: () => void }) {
  return <LiquidActionMenu items={[{ id: "edit", label: "Edit", onSelect: onEdit }]} />;
}`;
      }
      if (matched.category === "hooks" || matched.category === "lib") {
        return `// ${matched.path} (${matched.category})
import { /* named export from file */ } from "${matched.importPath}";

// Source: packages/ui/src/${matched.path}
// Import: ${matched.importPath}`;
      }

      const symbol = symbolOf(matched);
      const origin =
        matched.category === "ui"
          ? "shadcn"
          : matched.category === "reui"
            ? "ReUI"
            : matched.category === "motion"
              ? "beUI"
              : matched.category === "charts"
                ? "charts"
                : matched.category === "agents"
                  ? "beUI"
                  : matched.category === "custom"
                    ? "hand-written"
                    : "local";
      const docs =
        matched.category === "ui"
          ? "https://ui.shadcn.com/docs/components"
          : matched.category === "reui"
            ? "https://reui.io/docs"
            : matched.category === "motion"
              ? "https://beui.dev/components/motion"
              : matched.category === "agents"
                ? "https://beui.dev/components/agents"
                : "package README";

      return `// ${matched.path} (${matched.category} — ${origin})
import { ${symbol} } from "${matched.importPath}";

export function Example() {
  return <${symbol} />;
}

// Import: ${matched.importPath}
// Source: packages/ui/src/${matched.path}
// Preview: ${docs}`;
    }

    if (componentName) {
      return `// Component "${componentName}" not indexed. Try find_component first.
// @kumix/ui uses per-file imports, e.g.:
//   @kumix/ui/ui/button
//   @kumix/ui/reui/kanban
//   @kumix/ui/motion/tilt-card
//   @kumix/ui/agents/prompt-input
//   @kumix/ui/hooks/use-mobile`;
    }

    return `import "${packageName}";`;
  }
}

const server = new McpServer({
  name: "Kumix UI",
  version: SERVER_VERSION,
});

const kumixServer = new KumixUiMCPServer();

server.registerTool(
  "list_packages",
  {
    description:
      "List all available Kumix packages (scanned from packages/**). Includes @kumix/ui category counts (ui=shadcn, reui=ReUI, motion=beUI, agents=beUI AI, charts=Charts, custom=hand-written, hooks, lib).",
    inputSchema: {},
  },
  async () => kumixServer.listPackages(),
);

server.registerTool(
  "get_package_info",
  {
    description:
      "Get detailed package metadata, exports, peer deps, and sample import paths for @kumix/ui.",
    inputSchema: {
      package_name: z
        .string()
        .min(1, "Package name is required")
        .describe("The name of the package (e.g., @kumix/ui)"),
    },
  },
  async ({ package_name }) => kumixServer.getPackageInfo(package_name),
);

server.registerTool(
  "find_component",
  {
    description:
      'Find components by name or path. Returns importPath for consumers ("" = internal part). Filter by category: ui (shadcn), reui, motion (beUI), agents (beUI AI), charts, custom, hooks, lib.',
    inputSchema: {
      component_name: z
        .string()
        .min(1, "Component name is required")
        .describe(
          "Component or file name fragment (e.g. button, data-grid, tilt-card, prompt-input, use-mobile)",
        ),
      package_filter: z
        .string()
        .optional()
        .describe(
          "Optional filter: ui | reui | motion | agents | charts | custom | hooks | lib | package name fragment",
        ),
    },
  },
  async ({ component_name, package_filter }) =>
    kumixServer.findComponent(component_name, package_filter),
);

server.registerTool(
  "read_component_code",
  {
    description:
      "Read source relative to package src/ (e.g. components/ui/button.tsx, components/reui/kanban.tsx, components/motion/tilt-card.tsx, components/charts/treemap.tsx, components/agents/prompt-input.tsx, hooks/use-mobile.ts, lib/ease.ts).",
    inputSchema: {
      package_name: z
        .string()
        .min(1, "Package name is required")
        .describe("The package containing the component"),
      component_path: z
        .string()
        .min(1, "Component path is required")
        .describe("Relative path from src/, e.g. components/ui/button.tsx"),
    },
  },
  async ({ package_name, component_path }) =>
    kumixServer.readComponentCode(package_name, component_path),
);

server.registerTool(
  "get_usage_example",
  {
    description:
      "Usage example with correct per-file import path, plus package README when present.",
    inputSchema: {
      package_name: z
        .string()
        .min(1, "Package name is required")
        .describe("The package to get examples for"),
      component_name: z
        .string()
        .optional()
        .describe(
          "Optional component/file name (e.g. button, kanban, tilt-card, prompt-input, use-mobile, ease)",
        ),
    },
  },
  async ({ package_name, component_name }) =>
    kumixServer.getUsageExample(package_name, component_name),
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Kumix UI MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
