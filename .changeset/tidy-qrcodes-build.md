---
"@kumix/ui": minor
---

Added `motion/qr-code` — `AnimatedQrCode`, a canvas QR that builds in as a swarm of pieces, a spreading ripple, a scan sweep or rising smoke, and plays the build backwards on `shown={false}`. Encodes with `uqr` (new optional peer); exports `qrCodeMessages` and the `QrCodeVariant`/`QrCodeOrigin`/`AnimatedQrCodeProps` types. Reduced motion falls back to a plain fade.

Fixed: `motion/tooltip` closes when its anchor becomes `inert` (watched with a `MutationObserver`, including ancestors and detached anchors), so a label no longer stays visible over a modal or inert region; `open`/`onOpenChange` now describe the request while `inert` anchors force the rendered state.

Fixed: `useDismiss` accepts `layerRef` so an overlay can register a different boundary (the portaled panel) for other layers' outside presses and focus traps, which `motion/tooltip` uses to let overlays above it own Escape and Tab.

Fixed: `motion/combobox` input keeps a single font-size utility so caller classes override it, and sizes to at least 16px on coarse pointers or touch devices to stop iOS zooming on focus.