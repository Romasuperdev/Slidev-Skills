---
name: slidev-drawings
description: Annotate Slidev slides live with the built-in drawing tools, persist drawings, and make elements draggable and resizable with v-drag. Use when the user wants to sketch on slides during a talk, save annotations, or position images and boxes visually instead of with CSS.
---

# Slidev Drawings and Draggable Elements

## Live drawing

Slidev ships with a drawing layer (powered by drauu). Click the **pen icon** in the navigation bar to open the toolbar: pen, line, arrow, rectangle, ellipse, colours, stroke width, eraser, undo/redo and clear.

Drawings are synced between the presenter and audience views in real time.

## Configuration

```yaml
---
drawings:
  enabled: true          # true | false | dev
  persist: false         # save drawings to .slidev/drawings/ (and include them in builds/exports)
  presenterOnly: false   # only the presenter can draw
  syncAll: true          # sync drawings to all clients (false = presenter-only sync)
---
```

### Persisting annotations

With `persist: true`, drawings are written as SVG files in `.slidev/drawings/` and rendered in the built SPA and exports. Commit that folder if annotations are part of the deck; add it to `.gitignore` if they are throwaway.

## Draggable elements (v-drag)

Make any element movable and resizable directly in the browser while in dev mode.

### Using frontmatter positions

```md
---
dragPos:
  logo: Left,Top,Width,Height,Rotate
---

<img v-drag="'logo'" src="/logo.svg" />
```

Double-click the element in dev, drag/resize it, and Slidev writes the final values back into `dragPos` in your Markdown. You can start with placeholder values; Slidev replaces them.

### Inline position

```md
<img v-drag="[600, 100, 200, 120]" src="/badge.png" />

<v-drag pos="120,300,300,_">

**Draggable text box**

</v-drag>
```

`_` lets the height adapt to content.

### Draggable arrow

```md
<v-drag-arrow />
<v-drag-arrow two-way color="#e11d48" />
```

## Typical uses

- Callouts and arrows pointing at parts of a screenshot.
- Positioning logos, stickers and badges without fiddling with CSS.
- Live whiteboarding during Q&A (`drawings.enabled: true`, `presenterOnly: true`).

## Guidelines for agents

- When asked to "put X at the top right", use UnoCSS utilities (`absolute top-8 right-8`) — `v-drag` is for visual, hand-tuned placement by the user.
- When using `v-drag`, insert sensible starting positions so the element is visible immediately.
- Remind the user that positions are saved only when running the dev server with write access to the file.
- Use `persist: true` only when annotations should ship with the deck.
