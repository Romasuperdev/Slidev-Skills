---
name: slidev-project-structure
description: Organise a Slidev project's files and folders - components, layouts, public assets, styles, setup files, snippets and split slide files. Use when a deck grows beyond one file, when adding custom Vue components or layouts, or when the user asks where a file should go.
---

# Slidev Project Structure

Slidev uses convention over configuration: files placed in well-known folders are picked up automatically, with no imports or registration.

## Reference layout

```
my-slides/
├── slides.md            # entry point (headmatter + slides)
├── pages/               # optional: slides split into several files
│   ├── intro.md
│   └── demo.md
├── components/          # *.vue auto-registered as global components
│   └── Counter.vue
├── layouts/             # *.vue custom layouts (override theme layouts)
│   └── my-split.vue
├── public/              # static assets served from "/" (images, video, fonts)
│   └── diagram.png
├── snippets/            # code files imported with <<< @/snippets/...
│   └── example.ts
├── styles/              # global CSS, loaded automatically
│   └── index.css        # (a root-level style.css also works)
├── setup/               # hooks to configure Shiki, Mermaid, Monaco, shortcuts…
│   ├── main.ts
│   ├── shortcuts.ts
│   └── mermaid.ts
├── global-top.vue       # rendered above every slide
├── global-bottom.vue    # rendered below every slide (footers, logos)
├── uno.config.ts        # UnoCSS configuration
├── vite.config.ts       # Vite configuration
└── package.json
```

## Splitting a long deck

Keep `slides.md` as a table of contents and import other files with `src`:

```md
---
theme: seriph
title: Big Talk
---

# Big Talk

---
src: ./pages/intro.md
---

---
src: ./pages/demo.md
hide: false
---
```

Frontmatter written next to `src` is merged with (and overrides) the imported file's frontmatter. A file can contain several slides.

## Custom component

`components/Counter.vue`:

```vue
<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps<{ start?: number }>()
const count = ref(props.start ?? 0)
</script>

<template>
  <button class="px-4 py-2 rounded bg-teal-600 text-white" @click="count++">
    Count: {{ count }}
  </button>
</template>
```

Use it directly in Markdown: `<Counter :start="10" />`.

## Custom layout

`layouts/my-split.vue` — layouts receive the slide content through slots:

```vue
<template>
  <div class="slidev-layout grid grid-cols-[1fr_2fr] gap-8 h-full">
    <div class="bg-gray-100 dark:bg-gray-800 p-6"><slot name="aside" /></div>
    <div class="p-6"><slot /></div>
  </div>
</template>
```

```md
---
layout: my-split
---

::aside::
Sidebar content

Main content goes in the default slot.
```

## Assets

- Files in `public/` are referenced from the root: `![logo](/logo.svg)` or `image: /hero.jpg`.
- Relative paths (`./images/x.png`) are resolved by Vite and also work.
- Remote URLs work but are fetched at export time; prefer local copies for offline talks.

## Global footer example

`global-bottom.vue`:

```vue
<template>
  <footer v-if="$nav.currentPage !== 1" class="absolute bottom-3 right-6 text-xs opacity-60">
    {{ $nav.currentPage }} / {{ $nav.total }}
  </footer>
</template>
```

## Rules for agents

- Do not invent folders: use the names above exactly (`components`, `layouts`, `public`, `styles`, `setup`, `snippets`).
- Add a component only when Markdown + UnoCSS cannot express the idea; keep components small and prop-driven.
- Keep binary assets in `public/` and give them descriptive kebab-case names.
- After adding files, restart the dev server if a new folder was created (new layouts are not always picked up live).
