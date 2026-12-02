---
"@kumix/ui": patch
---

Fixed `motion/animated-toast-stack` sound: `sound` now plays per status — rising mallet notes for success, falling wooden knocks for error, a bell for info and neutral, a soft pop when a loading toast appears — and a loading toast that settles on success or error plays that result. One sound per update, ranked so an error is never drowned out by a batch. Still off by default and still muted by `SoundProvider`.

Fixed `motion/animated-toast-stack` layout: a long title clamps to two lines instead of truncating (`line-clamp-2`, `wrap-break-word`), the pill grows from 40px to fit, and the count stays aligned to the first line. Chips, close and action buttons use `bg-foreground/6` and the fixed layer uses `z-200` (Tailwind v4 opacity and z-index syntax).

Fixed keyboard focus visibility: `motion/tabs` triggers (default and pill variants) draw a `focus-visible` outline inside the tab so a scrolling tab list cannot clip it; `motion/bouncy-accordion` triggers use the same inset outline, since the theme's muted fill matched the card and was invisible; `motion/date-range-picker` choice buttons and day cells ring in `muted-foreground` against `background` instead of `ring`/`card`.
