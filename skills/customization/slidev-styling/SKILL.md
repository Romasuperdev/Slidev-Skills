---
name: slidev-styling
description: Style Slidev slides with UnoCSS utility classes, scoped per-slide styles, global CSS, fonts, dark mode and UnoCSS configuration. Use when the user wants to change colours, typography, spacing, backgrounds or brand styling, or when content needs precise visual positioning.
---

# Slidev Styling

Slidev includes UnoCSS (Tailwind-compatible utilities) with zero configuration.

## Utility classes

```md
<div class="grid grid-cols-2 gap-8 items-center">
  <div class="text-4xl font-bold text-teal-600">42 ms</div>
  <div class="text-sm opacity-75">median latency after the rewrite</div>
</div>
```

Apply classes to the whole slide via frontmatter:

```md
---
class: text-center bg-gradient-to-br from-slate-900 to-indigo-900 text-white
---
```

## Scoped styles (one slide)

```md
# Pricing

<style>
h1 {
  background: linear-gradient(90deg, #2563eb, #db2777);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
```

## Global styles

`styles/index.css` (or `style.css` at the project root) applies to every slide:

```css
:root {
  --slidev-theme-primary: #0f766e;
}

.slidev-layout h1 {
  font-weight: 700;
  letter-spacing: -0.02em;
}

.slidev-layout li {
  line-height: 1.7;
}
```

## Fonts

```yaml
---
fonts:
  sans: Inter
  serif: Merriweather
  mono: JetBrains Mono
  weights: '300,400,700'
  provider: google      # google (default) | none (use local fonts)
---
```

Use `provider: none` for offline talks and self-host font files in `public/`.

## Dark mode

```yaml
---
colorSchema: auto       # auto | light | dark
---
```

Use the `dark:` variant for per-scheme styles:

```md
<div class="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 p-6 rounded-xl">
  Readable in both schemes
</div>
```

## UnoCSS configuration

`uno.config.ts`:

```ts
import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    'card': 'p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800',
    'kicker': 'uppercase tracking-widest text-xs text-teal-500',
  },
  theme: {
    colors: {
      brand: { DEFAULT: '#0f766e', light: '#ccfbf1' },
    },
  },
})
```

Then use `<div class="card">` and `text-brand`.

## Backgrounds

```md
---
background: /bg.jpg          # image (cover / intro / default layouts)
---
```

```md
---
class: bg-[url(/texture.png)] bg-cover
---
```

## Canvas and readability

- Canvas is 980 px wide by default (`canvasWidth`) with `aspectRatio: 16/9`; content scales to fit the screen.
- Body text should stay ≥ 20 px at canvas size; titles 36–56 px.
- Check contrast (WCAG AA ≥ 4.5:1) for text on coloured backgrounds.

## Guidelines for agents

- Prefer utility classes for one-offs, `uno.config.ts` shortcuts for repeated patterns, and global CSS for typography.
- Do not hard-code colours on every slide; define brand tokens once.
- Test in both light and dark if `colorSchema: auto`.
- Avoid `!important`; if a theme style wins, increase selector specificity with `.slidev-layout`.
