---
"@kumix/ui": patch
---

Added `motion/flight-seat-map` — `FlightSeatMap`, an airline seat picker that draws the cabin as a tilted 3D floor from a `layout` (`columns` with an empty string for aisles, `sections` pricing rows as `standard`/`extra-legroom`/`premium`, `exitRows`, `skipRows`). Each entry in `passengers` takes one seat through a switcher, `taken` seats are blocked, and the selection is controlled with `value`/`onChange` or starts from `defaultValue` (`SeatSelection` = passenger id → seat id or `null`). The grid is one tab stop with arrow-key movement, every seat has a tooltip, a legend explains the fabric colours and a summary totals the prices in `currency`. Seats stand up row by row when the cabin scrolls into view; reduced motion skips the intro. Strings go through `labels` over `flightSeatMapMessages`. No new peer dependencies.

Fixed `ui/item` `xs` variant to also drop its padding inside a `data-slot="menu-content"` container, matching the existing `dropdown-menu-content` rule.
