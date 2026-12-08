---
name: slidev-quick-start
description: Scaffold and run a new Slidev presentation from scratch. Use when the user asks to create a new deck, start a Slidev project, turn notes or an outline into slides, or run/preview an existing slides.md.
---

# Slidev Quick Start

Slidev turns a single Markdown file (`slides.md`) into a web-based slide deck powered by Vite and Vue. This skill gets a working deck on screen in minutes.

## When to use

- "Create a presentation about X with Slidev"
- "Turn this outline / README / article into slides"
- "Set up a new Slidev project" or "run my slides"

## Prerequisites

- Node.js 18 or newer (20+ recommended). Check with `node -v`.
- A package manager: pnpm (recommended by Slidev), npm, yarn or bun.

## Option A — Full project (recommended)

```bash
pnpm create slidev            # or: npm init slidev@latest
# answer the prompts (project name, install deps), then:
cd my-slides
pnpm dev                      # opens http://localhost:3030
```

Generated `package.json` scripts:

```json
{
  "scripts": {
    "dev": "slidev --open",
    "build": "slidev build",
    "export": "slidev export"
  }
}
```

## Option B — Single file, no project

```bash
npm i -g @slidev/cli
slidev slides.md              # creates the file if it does not exist
```

## Minimal deck template

Start every new deck from this skeleton, then fill it in:

```md
---
theme: default
title: My Talk
info: |
  One-line abstract of the talk.
class: text-center
transition: slide-left
mdc: true
---

# My Talk

Subtitle or speaker name

---
layout: center
---

# Agenda

<Toc minDepth="1" maxDepth="1" />

---

# First point

- Key idea one
- Key idea two

<!--
Speaker notes go in the last HTML comment of a slide.
-->

---
layout: end
---

# Thank you
```

## Workflow for agents

1. **Clarify** audience, duration and tone only if unknown; otherwise assume a 10–15 slide technical talk.
2. **Outline first**: one idea per slide, 3–5 bullets maximum, a title on every slide.
3. **Scaffold** with Option A (or edit the existing `slides.md`).
4. **Write** content using `slidev-syntax-guide` and pick layouts with `slidev-layouts`.
5. **Enrich** where useful: code (`slidev-code-blocks`), diagrams (`slidev-mermaid`), reveals (`slidev-click-animations`).
6. **Run** `pnpm dev` and fix anything that fails to render (errors appear in the terminal and browser overlay).
7. **Deliver** with `slidev-export` (PDF) or `slidev-deployment` (static site).

## CLI essentials

| Command | Purpose |
|---|---|
| `slidev [file]` | Dev server with hot reload (default `slides.md`) |
| `slidev --port 4000 --open` | Custom port, open the browser |
| `slidev --remote` | Expose on the network (e.g. control from a phone) |
| `slidev build` | Static SPA in `dist/` |
| `slidev export` | PDF/PNG/PPTX/MD export (needs `playwright-chromium`) |
| `slidev format` | Normalise the Markdown file |
| `slidev theme eject` | Copy the current theme locally for editing |

## Quality checklist

- [ ] Headmatter (first block) sets `title`, `theme` and a default `transition`
- [ ] Each slide has a heading and ≤ 6 lines of body text
- [ ] No slide overflows the canvas at 980×552 (check in the browser)
- [ ] Speaker notes on content-heavy slides
- [ ] Dev server starts with no warnings

## Pitfalls

- Separators are `---` on their own line with blank lines around them; a `---` right after a slide's opening becomes that slide's frontmatter.
- The first frontmatter block is the **headmatter** and configures the whole deck.
- If a theme is missing, Slidev offers to install it; in non-interactive environments install it first (`pnpm add -D @slidev/theme-seriph`).
