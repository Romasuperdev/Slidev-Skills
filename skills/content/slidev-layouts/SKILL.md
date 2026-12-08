---
name: slidev-layouts
description: Choose and configure Slidev built-in layouts (cover, center, two-cols, image-right, section, quote, fact, iframe, end...) and their slots and options. Use when structuring slides, positioning content side by side, adding hero images, or building a custom layout.
---

# Slidev Layouts

Set a layout with `layout:` in a slide's frontmatter. Themes may add or restyle layouts; the ones below ship with Slidev's default theme.

## Picking a layout

| Goal | Layout |
|---|---|
| Title / first slide | `cover` (default for slide 1) or `intro` |
| Section divider | `section` |
| One centred message | `center` or `statement` |
| A big number or stat | `fact` |
| A quotation | `quote` |
| Text + text side by side | `two-cols` / `two-cols-header` |
| Text + image | `image-left` / `image-right` |
| Full-bleed image | `image` |
| Embed a web page | `iframe`, `iframe-left`, `iframe-right` |
| Raw canvas, no padding | `full` or `none` |
| Closing slide | `end` |
| Everything else | `default` |

## Examples

### Cover with background

```md
---
layout: cover
background: /cover.jpg
class: text-center
---

# Observability 101
Jane Doe · Conf 2026
```

### Two columns

```md
---
layout: two-cols
layoutClass: gap-12
---

# Pros

- Fast
- Simple

::right::

# Cons

- New
```

### Two columns with a header

```md
---
layout: two-cols-header
---

# Comparison

::left::

### REST

::right::

### GraphQL
```

### Image beside text

```md
---
layout: image-right
image: /architecture.png
backgroundSize: contain   # default is cover
---

# Architecture

- API gateway
- Workers
```

### Fact, statement, quote

```md
---
layout: fact
---

# 98%
of requests served from cache

---
layout: quote
---

# "Simplicity is prerequisite for reliability."
Edsger W. Dijkstra
```

### Iframe

```md
---
layout: iframe-right
url: https://sli.dev
---

# Live docs
```

### Section divider

```md
---
layout: section
---

# Part 2 — Implementation
```

## Positioning inside a default slide

When a layout is not enough, use UnoCSS utilities:

```md
<div class="grid grid-cols-3 gap-4 mt-8">
  <div class="p-4 rounded bg-blue-100 dark:bg-blue-900">One</div>
  <div class="p-4 rounded bg-blue-100 dark:bg-blue-900">Two</div>
  <div class="p-4 rounded bg-blue-100 dark:bg-blue-900">Three</div>
</div>

<div class="absolute bottom-10 right-10 text-sm opacity-60">Source: internal benchmark</div>
```

## Custom layouts

Create `layouts/<name>.vue`; it overrides any theme layout with the same name. Use `<slot />` for the default content and `<slot name="x" />` for `::x::` sections. Wrap with `class="slidev-layout"` to inherit theme padding. See `slidev-project-structure` for a full example.

## Guidelines for agents

- Vary layouts: avoid ten `default` slides in a row; use `section` between parts and `fact`/`statement` for key messages.
- Use `image-*` layouts instead of manually sized `<img>` tags when an image is half the slide.
- Use `center` for diagrams so they are not pushed to the top-left.
- Keep `two-cols` columns balanced (similar line counts).
- If the theme in use lacks a layout, Slidev falls back to `default` and logs a warning — check the terminal.
