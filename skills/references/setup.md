# Package and style setup

## Package

Check the consumer `package.json`, lockfile, workspace catalog, and package
manager first. Only add missing dependencies, using the existing manager:

```bash
bun add @kumix/ui @kumix/utils      # Bun
pnpm add @kumix/ui @kumix/utils     # pnpm
npm install @kumix/ui @kumix/utils # npm
yarn add @kumix/ui @kumix/utils     # Yarn
```

Core peers for most applications are React, Base UI,
class-variance-authority, Lucide, `@kumix/utils`, and `motion`. These six
are always required. The remaining 23 peers are **optional** via
`peerDependenciesMeta` — install only what your imported components need.
Use `kumix-ui_get_package_info` for current version constraints.

## Feature peers

| Feature                                                               | Peers                                                                   |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Data Grid                                                             | `@tanstack/react-table` (v9)                                            |
| Virtualized Cascader, Motion Table, Command Palette, Infinite Masonry | `@tanstack/react-virtual`                                               |
| Kanban, Sortable                                                      | `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `react-dom` |
| Calendar, Event Calendar, Gantt, Date Selector                        | `date-fns`, `@date-fns/tz`                                              |
| Tree                                                                  | `@headless-tree/core`                                                   |
| Chart                                                                 | `recharts`                                                              |
| Meta color hook                                                       | `next-themes`                                                           |
| Message Scroller, Questionnaire                                       | `@shadcn/react`                                                         |
| Code Block (agents, reui)                                             | `shiki`                                                                 |
| Command                                                               | `cmdk`                                                                  |
| Carousel                                                              | `embla-carousel-react`                                                  |
| Input OTP                                                             | `input-otp`                                                             |
| Calendar primitive                                                    | `react-day-picker`                                                      |
| Phone Input                                                           | `react-phone-number-input`                                              |
| Resizable                                                             | `react-resizable-panels`                                                |
| Motion Tooltip                                                        | `@floating-ui/dom`                                                      |
| Motion QR Code                                                        | `uqr`                                                                   |
| Motion + Agents                                                       | `motion`, `lenis`, `@paper-design/shaders-react`                        |

The package manifest marks 23 peers optional in `peerDependenciesMeta`, so a
package manager will not warn about feature peers you did not install. Install
only the peers listed for the features you import. Do not guess versions.

`react-dom` is used by portal-based drag-and-drop modules but is not currently
listed as an `@kumix/ui` peer. Verify it exists before using Kanban or Sortable;
do not treat this documentation as a substitute for fixing the central package
manifest.

## Prerequisites

Consumer projects must install `tailwindcss` and `shadcn` as devDependencies:

```bash
bun add -D tailwindcss shadcn
```

## Tailwind v4 styles

Minimal global stylesheet:

```css
@import "tailwindcss";
@import "shadcn/tailwind.css";
@import "@kumix/ui/theme";
```

All three imports are required:

- `tailwindcss` — Tailwind v4 core.
- `shadcn/tailwind.css` — Base theme variables and component classes.
- `@kumix/ui/theme` — Kumix design tokens (`success`, `info`, `warning`, `invert`, chart, sidebar).

Optionally import `@kumix/ui/css` for additional component styles. Override
semantic variables in the existing global stylesheet when product theming
requires it. Do not create a second component theme or patch package internals.

## Sounds

Motion components play synthesized Web Audio cues on by default. No audio
assets, no extra peer. Mount once at the app root:

```tsx
import { SoundProvider } from "@kumix/ui/lib/sound";

<SoundProvider enabled={muted ? false : true} volume={0.8}>
  <App />
</SoundProvider>;
```

Per-instance opt-out: `sound={false}`. Custom sounds: `useSound(recipe)` from
`@kumix/ui/lib/sound` with a recipe from `@kumix/ui/lib/sounds/<name>`.

## Package maintenance boundary

The central package repository may use Shadcn/ReUI registry commands to refresh
its maintained source. Consumer applications must never do this. Missing shared
components are added and released centrally, then consumed through a package
version update.
