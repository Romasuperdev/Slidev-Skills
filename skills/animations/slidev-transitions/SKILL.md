---
name: slidev-transitions
description: Configure slide-to-slide transitions in Slidev - built-in fade and slide effects, forward/backward pairs, View Transitions API morphs and custom CSS transitions. Use when the user wants smoother navigation, a consistent motion style, or element morphing between slides.
---

# Slidev Transitions

## Deck-wide default

```yaml
---
transition: slide-left
---
```

## Per slide

```md
---
transition: fade
---
```

The transition applies when entering that slide.

## Built-in transitions

| Name | Effect |
|---|---|
| `fade` | Cross-fade |
| `fade-out` | Fade out, then fade in |
| `slide-left` | Slide to the left (natural "next") |
| `slide-right` | Slide to the right |
| `slide-up` | Slide upward |
| `slide-down` | Slide downward |
| `view-transition` | Browser View Transitions API (morph shared elements) |

## Different forward and backward

```yaml
transition: slide-left | slide-right
```

The first value is used when moving forward, the second when going back — navigation feels spatially consistent.

## Morphing with View Transitions

Give the same `view-transition-name` to an element on two consecutive slides:

```md
---
transition: view-transition
mdc: true
---

# Title {.inline-block.view-transition-title}

---

# Title {.inline-block.view-transition-title}

Now with content below
```

```css
/* styles/index.css */
.view-transition-title { view-transition-name: title; }
```

Requires a browser supporting the View Transitions API (Chromium-based browsers, recent Safari). Others fall back to an instant switch.

## Custom transition

Transitions are Vue `<Transition>` names, so a CSS class set works:

```css
/* styles/index.css */
.zoom-enter-active,
.zoom-leave-active { transition: all 0.45s ease; }
.zoom-enter-from { opacity: 0; transform: scale(0.92); }
.zoom-leave-to   { opacity: 0; transform: scale(1.08); }
```

```yaml
transition: zoom
```

Object form for full control:

```yaml
transition:
  name: zoom
  mode: out-in
```

## Guidelines for agents

- Pick one default for the deck (`slide-left | slide-right` is a safe choice) and deviate only for meaning: `fade` into a section slide, `view-transition` for before/after morphs.
- Avoid flashy, long transitions (> 500 ms) in technical talks.
- Transitions do not appear in PDF/PNG exports — never rely on them to convey information.
- Respect accessibility: offer a calm alternative (`fade`) if the audience may be motion-sensitive.
