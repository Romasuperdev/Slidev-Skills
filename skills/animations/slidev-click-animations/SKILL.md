---
name: slidev-click-animations
description: Reveal content progressively in Slidev with v-click, v-after, v-clicks, v-switch, click ranges, v-mark highlights and v-motion. Use when the user wants bullets to appear one by one, step-by-step builds, emphasis annotations, or click-synchronised animation.
---

# Slidev Click Animations

Every click advances a counter on the current slide; directives decide what appears, hides or moves at each step.

## v-click — show on click

```md
<div v-click>Appears on click 1</div>
<div v-click>Appears on click 2</div>

<v-click>

**Component form** — appears on click 3

</v-click>
```

## v-after — together with the previous click

```md
<div v-click>Question?</div>
<div v-after>Shown at the same time as the question</div>
```

## Hide on click

```md
<div v-click.hide>Visible until click 1, then hidden</div>
```

## Explicit positions and ranges

```md
<div v-click="3">Exactly at click 3</div>
<div v-click="'+2'">Two clicks after the previous element</div>
<div v-click="[2, 4]">Visible from click 2, hidden again at click 4</div>
```

Set the total number of clicks of a slide with `clicks: 6` in frontmatter when using absolute positions.

## v-clicks — reveal list items one by one

```md
<v-clicks>

- First
- Second
- Third

</v-clicks>
```

Options: `depth="2"` for nested lists, `every="2"` to reveal two items per click.

## v-switch — swap content per step

```md
<v-switch>
  <template #1>Step one</template>
  <template #2>Step two</template>
  <template #3-5>Steps three to five</template>
</v-switch>
```

## v-mark — hand-drawn highlights (Rough Notation)

```md
This is <span v-mark.underline.orange>important</span>.

<span v-mark.circle.red="3">circled at click 3</span>

<span v-mark="{ at: 2, color: '#16a34a', type: 'box' }">boxed</span>
```

Types: `underline`, `box`, `circle`, `highlight`, `strike-through`, `crossed-off`, `bracket`.

## v-motion — motion presets (@vueuse/motion)

```html
<div
  v-motion
  :initial="{ x: -80, opacity: 0 }"
  :enter="{ x: 0, opacity: 1, transition: { delay: 200 } }"
  :click-1="{ y: 40 }"
  :click-2-4="{ scale: 1.2 }"
  :leave="{ opacity: 0 }"
>
  Slides in, moves on click 1, scales during clicks 2–4
</div>
```

## Reading the click state

```md
<div v-if="$clicks >= 2" class="text-green-500">Unlocked after 2 clicks</div>
```

## Custom styling

Hidden elements get `.slidev-vclick-hidden` (opacity 0 by default). Change the effect globally in `styles/index.css`:

```css
.slidev-vclick-target { transition: all 400ms ease; }
.slidev-vclick-hidden { opacity: 0; transform: translateY(12px); }
```

## Guidelines for agents

- Use reveals to pace a story, not on every slide; 0–5 clicks per slide is plenty.
- Prefer `<v-clicks>` for lists over many individual `v-click` attributes.
- Keep blank lines around Markdown inside `<v-click>` / `<v-clicks>`.
- Code highlight steps, Magic Move and LaTeX steps also consume clicks — count them when using absolute positions.
- Remember `slidev export --with-clicks` if every step must appear in the PDF.
- Mirror click steps in speaker notes with `[click]` markers.
