---
name: slidev-components
description: Use Slidev built-in Vue components (Toc, Arrow, Transform, AutoFitText, Youtube, Tweet, LightOrDark, RenderWhen, SlideCurrentNo, VClicks, VDrag...) and write custom components. Use when a slide needs a table of contents, arrows, embeds, scaling, slide numbers, or interactive elements.
---

# Slidev Components

Built-in components are available in every slide without imports. Custom `.vue` files in `components/` are registered globally too.

## Built-in components

| Component | Purpose | Example |
|---|---|---|
| `<Toc>` | Table of contents from slide headings | `<Toc minDepth="1" maxDepth="2" columns="2" />` |
| `<Arrow>` | Straight arrow between two points | `<Arrow x1="100" y1="300" x2="400" y2="200" color="#e11d48" />` |
| `<VDragArrow>` | Arrow you can reposition in the browser | `<VDragArrow />` |
| `<Transform>` | Scale/translate content | `<Transform :scale="0.8" origin="top center">…</Transform>` |
| `<AutoFitText>` | Font size adapts to the box | `<AutoFitText :max="200" :min="60" modelValue="Big!" />` |
| `<Link>` | Link to another slide | `<Link to="5">Go to demo</Link>` or `to="demo"` (routeAlias) |
| `<SlideCurrentNo>` / `<SlidesTotal>` | Page numbers | `<SlideCurrentNo /> / <SlidesTotal />` |
| `<Youtube>` | Embed a video | `<Youtube id="dQw4w9WgXcQ" width="640" height="360" />` |
| `<Tweet>` | Embed a post from X | `<Tweet id="1390115482657726468" scale="0.65" />` |
| `<LightOrDark>` | Different content per color scheme | see below |
| `<RenderWhen>` | Render only in a context | `<RenderWhen context="presenter">…</RenderWhen>` |
| `<VClick>`, `<VClicks>`, `<VAfter>`, `<VSwitch>` | Click-driven reveals | see `slidev-click-animations` |
| `<VDrag>` | Draggable, resizable box | see `slidev-drawings` |
| `<PoweredBySlidev>` | Small credit badge | `<PoweredBySlidev />` |

### Light / dark variants

```md
<LightOrDark>
  <template #dark>
    <img src="/logo-dark.svg" />
  </template>
  <template #light>
    <img src="/logo-light.svg" />
  </template>
</LightOrDark>
```

### Agenda slide

```md
---
layout: center
hideInToc: true
---

# Agenda

<Toc minDepth="1" maxDepth="1" mode="onlyCurrentTree" />
```

`mode` can be `all` (default), `onlyCurrentTree` or `onlySiblings`. Exclude slides with `hideInToc: true`; set their TOC label with `title:`.

### Shrinking an overflowing block

```md
<Transform :scale="0.75">

| Large | table | here |
|---|---|---|
| … | … | … |

</Transform>
```

Prefer splitting the slide; use `Transform` (or the `zoom: 0.8` frontmatter) only as a last resort.

## Custom components

`components/StatCard.vue`:

```vue
<script setup lang="ts">
defineProps<{ value: string; label: string; tone?: 'blue' | 'green' | 'red' }>()
</script>

<template>
  <div class="rounded-xl p-6 text-center shadow"
       :class="{
         'bg-blue-100 text-blue-900': tone === 'blue' || !tone,
         'bg-green-100 text-green-900': tone === 'green',
         'bg-red-100 text-red-900': tone === 'red',
       }">
    <div class="text-5xl font-bold">{{ value }}</div>
    <div class="mt-2 text-sm uppercase tracking-wide">{{ label }}</div>
  </div>
</template>
```

```md
<div class="grid grid-cols-3 gap-6 mt-10">
  <StatCard value="3x" label="Faster builds" tone="green" />
  <StatCard value="-40%" label="Cloud cost" />
  <StatCard value="0" label="Downtime" tone="red" />
</div>
```

Inside components you can use Slidev composables: `import { useNav, useSlideContext, useDarkMode } from '@slidev/client'`.

## Guidelines for agents

- Reach for a built-in before writing a custom component.
- Keep custom components presentational: props in, markup out; no network calls during a talk.
- Embeds (`Youtube`, `Tweet`, iframes) need internet access and will be blank in offline PDF exports — mention this to the user and provide a fallback screenshot when exporting.
- Component names are case-sensitive in templates; match the file name (`StatCard.vue` → `<StatCard />`).
