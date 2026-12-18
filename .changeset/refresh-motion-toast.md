---
"@kumix/ui": patch
---

Fix `ToastContainer` so `defaultDuration` applies when a helper omits the duration. Refresh `AnimatedToastStack`, add the beUI `Toaster` and `toast` API, and add `LiquidActionMenu`. The stack renderer now manages countdowns; `useAnimatedToastStack` no longer returns `pause` or `resume`.
