---
name: slidev-mermaid
description: Add Mermaid diagrams to Slidev slides - flowcharts, sequence, class, state, ER, Gantt, timeline and mindmap - with theming, scaling and click-by-click reveals. Use when the user asks for a diagram, architecture overview, flow, process or timeline in a deck.
---

# Slidev Mermaid Diagrams

Slidev renders fenced `mermaid` blocks as SVG diagrams — no plugin to install.

## Basic diagram

````md
```mermaid
flowchart LR
  User -->|HTTPS| Gateway
  Gateway --> API
  API --> DB[(PostgreSQL)]
  API --> Cache[(Redis)]
```
````

## Options

````md
```mermaid {theme: 'neutral', scale: 0.8}
sequenceDiagram
  autonumber
  Browser->>API: POST /login
  API->>Auth: verify(credentials)
  Auth-->>API: token
  API-->>Browser: 200 + cookie
```
````

- `theme`: `default`, `neutral`, `dark`, `forest`, `base`.
- `scale`: shrink or grow the rendered SVG (0.5–1.5 is typical).

## Diagram cheat sheet

| Need | Keyword |
|---|---|
| Architecture / process | `flowchart TD` or `flowchart LR` |
| Request/response | `sequenceDiagram` |
| Data model | `erDiagram` |
| Object model | `classDiagram` |
| Lifecycle | `stateDiagram-v2` |
| Plan / roadmap | `gantt` or `timeline` |
| Brainstorm | `mindmap` |
| Git history | `gitGraph` |

### Grouped architecture

````md
```mermaid {scale: 0.75}
flowchart TB
  subgraph Client
    Web[Web app]
    Mobile[Mobile app]
  end
  subgraph Backend
    API[API service]
    Worker[Job worker]
  end
  Web & Mobile --> API
  API --> Queue[[Queue]] --> Worker
  classDef hot fill:#fde68a,stroke:#d97706
  class API hot
```
````

## Layout on the slide

````md
---
layout: center
---

# Request flow

<div class="w-180">

```mermaid
flowchart LR
  A --> B --> C
```

</div>
````

Use `layout: center` or a width wrapper so wide diagrams are not clipped. For text + diagram, use `two-cols` and put the diagram in `::right::`.

## Reveal step by step

Wrap successive diagrams in `v-switch` or stack blocks with `v-click`:

````md
<v-switch>
<template #0>

```mermaid
flowchart LR
  A --> B
```

</template>
<template #1>

```mermaid
flowchart LR
  A --> B --> C
```

</template>
</v-switch>
````

## Global configuration

`setup/mermaid.ts`:

```ts
import { defineMermaidSetup } from '@slidev/types'

export default defineMermaidSetup(() => ({
  theme: 'base',
  themeVariables: {
    primaryColor: '#dbeafe',
    primaryBorderColor: '#2563eb',
    fontFamily: 'Inter',
  },
}))
```

## Guidelines for agents

- 5–12 nodes per diagram; split bigger systems across slides.
- Prefer `LR` for wide 16:9 slides, `TD` for hierarchies.
- Quote labels containing special characters: `A["Auth (OAuth2)"]`.
- Validate syntax mentally: one statement per line, no trailing arrows. If the slide shows a red error, simplify the offending line.
- Match colours to the deck theme via `classDef` or `themeVariables` instead of inline styles everywhere.
- In `v-switch`/HTML wrappers, keep blank lines around the fenced block or it will not render.
