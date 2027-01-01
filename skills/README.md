# kumix-ui skill

Agent skill for building, fixing, and reviewing Kumix product interfaces with the published `@kumix/ui` package — never installing component source into the consuming app.

## What it covers

- `@kumix/ui` component discovery and composition across all six categories (`ui`, `reui`, `motion`, `agents`, `charts`, `custom`), plus `hooks/` and `lib/`
- Setup: peer dependencies (6 required, 23 optional), Tailwind v4 style wiring, app-wide `SoundProvider`
- Category preference rules when capabilities overlap (ReUI over shadcn, packaged over hand-made)
- [Usage patterns](references/patterns.md) for DataGrid v9 selection and pinning, Kanban drag state, Cascader, filter validation, chat/agent UI and overlays
- [Hook contracts](references/hooks.md), including clipboard success and error handling
- MCP-first discovery: `kumix-ui_*` tools, ReUI MCP when connected

## Layout

| File                       | Contents                                                                                                                                                |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SKILL.md`                 | Rules, category table, import patterns, MCP usage                                                                                                       |
| `references/components.md` | Full inventory per category (ui, reui, motion, agents, charts, custom) + multi-file dirs, index entries, `lib/` runtime (`sound`, `sounds/*`, `layers`) |
| `references/hooks.md`      | All 29 hooks incl. `use-row-cursor`, `use-on-open`, `use-dismiss`, `use-controllable`                                                                   |
| `references/patterns.md`   | Composition patterns: DataGrid, Kanban, filters, chat, forms, overlays, dropdown-menu, context-meter                                                    |
| `references/setup.md`      | Install, feature peers, Tailwind v4 `@import`/`@source`, maintenance boundary                                                                           |

## Maintenance

Source of truth is the package repo (`packages/ui` in the kumix `ui` monorepo). After component/hook/peer changes land there, mirror them into `references/` and the SKILL.md tables. Verify imports against the version installed in the consuming app.
