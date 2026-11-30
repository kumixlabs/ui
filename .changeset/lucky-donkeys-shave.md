---
"@kumix/ui": minor
---

Added motion components: `add-to-cart`, `animated-sidebar/*`, `animated-toast-stack/*`, `attachment-upload/*`, `bookmark-button`, `click-burst`, `confetti`, `copy-button`, `delete-button`, `download-button`, `dropdown-menu/*`, `follow-button`, `like-button`, `lock-toggle`, `message-status`, `mute-toggle`, `notification-bell`, `poll-vote`, `reaction-picker`, `refresh-button`, `send-button`, `share-button`, `star-rating`, `status-icon`, `text-morph`, `upvote-button`, `wave-reveal`; agents components `ai-sidebar/*`, `clip-resize-frame`, `context-meter`, `icon-swap`, `voice-note`; and parts for existing `combobox/*`, `date-range-picker/*`, `menu/*`.

Added synthesized UI sounds: `SoundProvider`/`useSound` from `lib/sound`, one recipe per file under `lib/sounds/*`, with `lib/layers`, `lib/scroll-lock`, `lib/merge-refs`, `lib/color`, `lib/touch` helpers. Sounds are on by default — wrap the app in `<SoundProvider enabled={false}>` to mute.

Added hooks `use-controllable`, `use-copy`, `use-status-open`. Updated reui (`cascader`, `event-calendar`, `filters`, `gantt`, `code-block`, `tree`, …), charts (`xy` model/scale/axis infra) and existing hooks (`use-dismiss` layer stack + `outsidePress`/`focusOutside`, `use-slider`, `use-focus-trap`, `use-modal-scope`).

Fixed: `dir/index.tsx` entries (`motion/multi-select`, `motion/wallet-card`, `motion/button`, `motion/table`, `motion/availability-scheduler`, `agents/agent-activity`, `agents/approval-card`) now resolve at `@kumix/ui/<group>/<dir>` as documented — the undocumented `.../<dir>/index` path no longer exists. Replaced all `@/` alias imports with relative paths; refreshed README, AGENTS and CONTRIBUTING to match the current layout.
