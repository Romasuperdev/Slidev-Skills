---
name: slidev-navigation
description: Control navigation in Slidev - keyboard shortcuts, URL routes, overview mode, slide links and aliases, programmatic navigation and custom shortcuts. Use when the user asks how to move around a deck, link between slides, jump to a slide, build an interactive menu, or change key bindings.
---

# Slidev Navigation

## Default keyboard shortcuts

| Key | Action |
|---|---|
| `Space` / `→` | Next animation or slide |
| `←` / `Shift+Space` | Previous animation or slide |
| `↓` | Next slide (skip remaining clicks) |
| `↑` | Previous slide (skip clicks) |
| `o` | Toggle overview (grid of all slides) |
| `d` | Toggle dark mode |
| `g` | "Go to" slide prompt |
| `f` | Fullscreen |
| `Esc` | Exit overview / close dialogs |

The bottom-left navigation bar (hover to reveal) exposes the same actions plus presenter mode, drawings, camera and settings.

## URL routes

| Route | View |
|---|---|
| `/` or `/1` | First slide |
| `/12` | Slide 12 |
| `/12?clicks=2` | Slide 12 after two clicks |
| `/presenter` | Presenter view |
| `/presenter/5` | Presenter view at slide 5 |
| `/overview` | Overview of all slides with notes |
| `/export` | In-browser exporter |

For static hosts without SPA rewrites, use hash URLs:

```yaml
---
routerMode: hash
---
```

## Linking between slides

Give a slide a stable alias:

```md
---
routeAlias: demo
---

# Live demo
```

Link to it from anywhere:

```md
<Link to="demo">Jump to the demo</Link>
<Link to="12" title="Appendix" />
[Back to start](/1)
```

Aliases survive slide reordering — prefer them over numbers.

## Programmatic navigation

In Markdown/Vue templates, the `$nav` helper is available:

```md
<button class="px-3 py-1 border rounded" @click="$nav.go(8)">Pricing</button>
<button @click="$nav.next()">Next</button>
<span>{{ $nav.currentPage }} / {{ $nav.total }}</span>
```

In components:

```ts
import { useNav } from '@slidev/client'
const { next, prev, go, currentPage, total, clicks } = useNav()
```

## Custom shortcuts

`setup/shortcuts.ts`:

```ts
import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'

export default defineShortcutsSetup((nav: NavOperations, base: ShortcutOptions[]) => {
  return [
    ...base, // keep the defaults
    { key: 'enter', fn: () => nav.next(), autoRepeat: true },
    { key: 'backspace', fn: () => nav.prev(), autoRepeat: true },
  ]
})
```

## Hiding slides

```md
---
hide: true      # removed from navigation and exports
---
```

## Guidelines for agents

- Add an agenda slide with `<Toc>` and use `routeAlias` for sections you may jump to during Q&A.
- Use `hide: true` for backup slides instead of deleting them.
- When deploying to GitHub Pages without a 404 fallback, set `routerMode: hash` (see `slidev-deployment`).
- Many presentation clickers send `PageDown`/`PageUp` or arrow keys, which work by default.
