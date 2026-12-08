---
name: slidev-syntax-guide
description: Write correct Slidev Markdown - slide separators, headmatter, per-slide frontmatter, speaker notes, MDC syntax, imports and inline Vue. Use whenever writing or editing the content of slides.md or fixing slides that render incorrectly.
---

# Slidev Syntax Guide

## Slides and separators

Slides are separated by `---` on its own line, surrounded by blank lines.

```md
# Slide 1

Content

---

# Slide 2
```

## Headmatter (deck configuration)

The first YAML block configures the whole deck **and** the first slide:

```yaml
---
theme: seriph
title: Building Fast APIs
titleTemplate: '%s - Conf 2026'
author: Jane Doe
info: |
  ## Building Fast APIs
  Abstract shown in the info panel.
colorSchema: auto        # auto | light | dark
aspectRatio: 16/9
canvasWidth: 980
lineNumbers: false
transition: slide-left
mdc: true
download: true           # offer a PDF download in the built SPA
exportFilename: fast-apis
fonts:
  sans: Inter
  mono: Fira Code
---
```

## Per-slide frontmatter

```md
---
layout: image-right
image: /photo.jpg
class: text-left
transition: fade
clicks: 3
hideInToc: false
level: 2
---
```

Common keys: `layout`, `class`, `background`, `transition`, `clicks`, `hide` (skip the slide), `hideInToc`, `title` (override TOC title), `level`, `routeAlias`, `zoom`, `src`.

Alternative: put frontmatter in a fenced `yaml` block at the very top of the slide (useful for editors that mis-highlight `---`):

````md
---

```yaml
layout: center
```

# Centered slide
````

## Speaker notes

The **last** HTML comment of a slide is its note. Markdown works inside.

```md
# Results

- 3x faster

<!--
Mention the benchmark setup.
[click] Emphasise the p99 latency.
-->
```

`[click]` markers sync note paragraphs with click steps (see `slidev-presenter-mode`).

## Markdown features

- Standard GitHub-flavoured Markdown: lists, tables, images, links, footnotes.
- Inline HTML and Vue components: `<div class="grid grid-cols-2 gap-4">…</div>`.
- Leave a blank line between HTML tags and Markdown inside them so the Markdown is parsed.

```md
<div class="grid grid-cols-2 gap-6">
<div>

### Before
- slow

</div>
<div>

### After
- fast

</div>
</div>
```

## MDC syntax (`mdc: true`)

````md
This is [important]{.text-red-500 .font-bold} text.

![](/chart.png){width=500px .rounded-lg .shadow}

::code-group
```ts [main.ts]
console.log('a')
```
```js [main.js]
console.log('b')
```
::
````

## Vue in Markdown

```md
Current slide: {{ $nav.currentPage }} / {{ $nav.total }}

<div v-if="$nav.clicks > 1">Shown after two clicks</div>
```

Global helpers: `$nav` (navigation), `$clicks`, `$slidev` (config, theme, nav), `$frontmatter`, `$page`.

## Slots for layouts

Layouts with named slots use `::name::` markers:

```md
---
layout: two-cols
---

# Left side

::right::

# Right side
```

## Scoped styles

A `<style>` block inside a slide only affects that slide:

```md
# Big title

<style>
h1 { color: #2563eb; font-size: 4rem; }
</style>
```

## Common mistakes

| Symptom | Fix |
|---|---|
| Slide content appears as YAML | A `---` directly follows another; add content or blank lines |
| Markdown not rendered inside `<div>` | Add blank lines around the Markdown |
| Note shows on the slide | Notes must be the **last** element of the slide |
| Headmatter ignored | It must be the very first thing in the file |
