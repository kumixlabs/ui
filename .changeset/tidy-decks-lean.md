---
"@kumix/ui": minor
---

Added `motion/swipe-deck` — `SwipeDeck`, a card stack you swipe left or right. The top card follows the pointer and tilts around the point you grabbed it; past `threshold`, or on a fast flick, it flies off with its release speed while the cards behind lean forward and glide up a slot. Drag up or down rubber-bands instead of scrolling. Pass, undo and like buttons sit under the deck (`controls`, custom `leftIcon`/`rightIcon`), undo brings the last card back in from the side it left. Decisions are controlled through `value`/`onValueChange` (or `defaultValue`) as `{ id, direction }` records, with `onSwipe` and `onUndo` callbacks. Cards behind the top one are `inert`, the deck announces "Liked x" / "Passed on x" / "Brought back x" through a polite live region, and strings come from `swipeDeckMessages` (`labels` or `LocaleProvider`). Optional `sound` plays a whoosh per swipe and a lift on undo, muted by `SoundProvider`. No new peer dependencies.

Fixed `motion/collapsible` content no longer squashes its children when they change size: the layout animation projects position only.

Fixed `ui/input-group` focus ring, invalid ring, disabled fill and opacity no longer apply when the focused, invalid or disabled control lives inside a popover (for example a combobox list) rather than directly in the group. Matches upstream shadcn `base-nova`.
