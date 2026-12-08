---
name: slidev-code-blocks
description: Present source code in Slidev with Shiki syntax highlighting, step-by-step line highlighting, line numbers, max height, TwoSlash type hints, code groups and imported snippets. Use when a slide shows code, a terminal command, a diff or a config file.
---

# Slidev Code Blocks

Slidev highlights code with Shiki at build time, so it looks identical in dev, the built SPA and exports.

## Basic block

````md
```ts
export function add(a: number, b: number) {
  return a + b
}
```
````

## Line highlighting

````md
```ts {2,3}
const a = 1
const b = 2   // highlighted
const c = 3   // highlighted
```
````

Ranges and steps — each `|` is one click:

````md
```ts {1|2-3|5|all}
function greet(name: string) {
  const msg = `Hello ${name}`
  console.log(msg)

  return msg
}
```
````

- `{*}` or `{all}` highlights everything; `{none}` highlights nothing.
- Combine with `v-click` timing: `{1|3}{at: 2}` starts the steps at click 2.

## Options

A second brace group holds options:

````md
```ts {2|4}{lines: true, startLine: 10, maxHeight: '220px'}
// ...
```
````

| Option | Effect |
|---|---|
| `lines: true` | Show line numbers for this block (`lineNumbers: true` in headmatter enables globally) |
| `startLine: n` | First line number |
| `maxHeight: '200px'` | Scrollable block for long code |
| `at: n` | Click at which highlighting steps begin |

## Diffs and focus

Shiki transformers notation is supported in comments:

````md
```ts
const port = 3000 // [!code --]
const port = Number(process.env.PORT) // [!code ++]
const host = 'localhost' // [!code highlight]
```
````

## TwoSlash (TypeScript hover types)

````md
```ts twoslash
import { ref } from 'vue'
const count = ref(0)
//    ^?
```
````

Shows inferred types inline — great for TypeScript talks. It compiles the snippet, so keep it valid.

## Importing snippets from files

```md
<<< @/snippets/server.ts

<<< @/snippets/server.ts#routes ts {2|4-6}{lines: true}
```

`@` is the project root. `#routes` imports a VS Code region (`// #region routes … // #endregion routes`). Keeps slides short and code testable.

## Code groups (tabs)

Requires `mdc: true`:

````md
::code-group

```bash [pnpm]
pnpm add -D playwright-chromium
```

```bash [npm]
npm i -D playwright-chromium
```

::
````

## Related skills

- Animate code between versions → `slidev-magic-move`
- Live-editable / runnable code → `slidev-monaco-editor`

## Guidelines for agents

- Max ~15 visible lines per block; otherwise split, use `maxHeight`, or import a region.
- Always set the language for correct highlighting (`bash`, `ts`, `vue`, `yaml`, `json`, `diff`…).
- Use step highlighting to walk through code in the order you will talk about it.
- Use a font size that stays readable: wrap in `<div class="text-xs">` only for appendix slides.
- Do not paste secrets or real tokens into code samples.
