---
name: slidev-magic-move
description: Animate code smoothly between versions in Slidev with Shiki Magic Move, so tokens glide from one step to the next. Use for refactoring walkthroughs, step-by-step code evolution, before/after comparisons, or building up a function incrementally.
---

# Slidev Magic Move

Magic Move morphs one code block into the next on each click; unchanged tokens slide into place, new ones fade in. It is ideal for showing how code evolves.

## Syntax

Wrap several code blocks in a block fenced with **four** backticks and the `md magic-move` info string. Each inner block is one step (one click).

`````md
````md magic-move
```js
console.log(`Step ${1}`)
```
```js
console.log(`Step ${1 + 1}`)
```
```ts
console.log(`Step ${3}` as string)
```
````
`````

## With options and line highlighting

`````md
````md magic-move {at: 2, lines: true}
```ts {*|2}
function sum(items) {
  return items.reduce((a, b) => a + b, 0)
}
```
```ts {2-3}
function sum(items: number[]): number {
  if (items.length === 0) return 0
  return items.reduce((a, b) => a + b, 0)
}
```
````
`````

- `at: n` — click on which the animation starts.
- `lines: true` — show line numbers.
- Per-step `{…}` highlight ranges add extra clicks inside a step.

## Importing steps from files

`````md
````md magic-move
<<< @/snippets/v1.ts
<<< @/snippets/v2.ts
<<< @/snippets/v3.ts
````
`````

## Recipe: refactoring story

1. Step 1 — the naive version.
2. Step 2 — extract a function (only a few lines change).
3. Step 3 — add types.
4. Step 4 — final version, optionally highlight the key line.

Keep variable names stable between steps: Magic Move matches identical tokens, so renaming everything at once produces a cross-fade rather than a move.

## Guidelines for agents

- Use the exact fence structure: an outer fence of **four** backticks followed by `md magic-move`, and inner fences of **three** backticks. Mismatched fence lengths are the #1 cause of breakage.
- 2–5 steps per slide; more becomes hard to follow.
- Keep every step the same language unless the point is to change it (JS → TS is fine).
- Keep blocks under ~15 lines so the slide does not resize between steps.
- In PDF export, use `slidev export --with-clicks` to capture each step as a page; otherwise only the final state is exported.
