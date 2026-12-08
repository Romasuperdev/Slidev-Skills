---
name: slidev-monaco-editor
description: Embed live, editable code in Slidev with the Monaco editor - editable blocks, side-by-side diffs and runnable JavaScript/TypeScript with output. Use for live coding, interactive demos, or letting the audience see code execute on the slide.
---

# Slidev Monaco Editor

Adding `{monaco}` to a code block turns it into a VS Code-style editor (IntelliSense, type checking) directly on the slide.

## Enable

Monaco is on by default in dev. Control it in the headmatter:

```yaml
---
monaco: true     # true | dev | build | false
---
```

- `dev` — only in `slidev` dev mode (lighter builds).
- `build` — also include it in `slidev build` output.

## Editable block

````md
```ts {monaco}
import { ref } from 'vue'

const count = ref(0)
count.value++
```
````

## Diff editor

Separate original and modified code with `~~~`:

````md
```ts {monaco-diff}
const total = items.reduce((a, b) => a + b)
~~~
const total = items.reduce((a, b) => a + b, 0)
```
````

## Runnable code

````md
```ts {monaco-run}
function fib(n: number): number {
  return n < 2 ? n : fib(n - 1) + fib(n - 2)
}
console.log([...Array(10).keys()].map(fib))
```
````

Output (console logs, return values) appears below the editor and updates as you type.

Options:

````md
```ts {monaco-run} {autorun: false, showOutputAt: '+1', height: 'auto'}
console.log('Runs when you click ▶ or on the next click')
```
````

| Option | Meaning |
|---|---|
| `autorun: false` | Run only when the play button is pressed |
| `showOutputAt: '+1'` | Reveal output on the next click |
| `height: 'auto'` | Grow with content (or a fixed value like `'300px'`) |
| `editorOptions: { lineNumbers: 'on' }` | Pass Monaco editor options |

Runnable languages out of the box: JavaScript and TypeScript. Other languages can be added via a custom code runner in `setup/code-runners.ts`.

## Configuring Monaco

`setup/monaco.ts`:

```ts
import { defineMonacoSetup } from '@slidev/types'

export default defineMonacoSetup(() => {
  return {
    editorOptions: {
      wordWrap: 'on',
      fontSize: 16,
    },
  }
})
```

Type definitions for imported npm packages are fetched automatically when available; add `monacoTypesSource: local` (headmatter) to use locally installed types.

## Guidelines for agents

- Use Monaco only where interactivity adds value; static `slidev-code-blocks` are faster and export better.
- Keep runnable examples pure and fast: no network, no infinite loops, no `alert()`.
- Exports render the editor as a static snapshot; for PDFs, show output in a regular block too.
- Rehearse: live coding depends on the dev server or a `monaco: build` deploy.
- Set a larger `fontSize` for big rooms.
