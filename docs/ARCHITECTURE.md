# Architecture

Slidev Skills is a collection of independent `SKILL.md` files. An agent sees only each skill's `name` and `description` up front, and loads the full instructions on demand when a task matches. This keeps context small while giving the agent deep, accurate guidance exactly when it needs it.

## How the skills fit together

```mermaid
flowchart TD
  user(("User")) -->|"requests a deck"| agent(("AI agent"))

  subgraph gs["Getting started"]
    quick["slidev-quick-start"]
    structure["slidev-project-structure"]
  end
  subgraph content["Content and code"]
    syntax["slidev-syntax-guide"]
    layouts["slidev-layouts"]
    components["slidev-components"]
    code["slidev-code-blocks"]
    magic["slidev-magic-move"]
    monaco["slidev-monaco-editor"]
  end
  subgraph visuals["Visuals and animation"]
    mermaid["slidev-mermaid"]
    plantuml["slidev-plantuml"]
    latex["slidev-latex"]
    clicks["slidev-click-animations"]
    transitions["slidev-transitions"]
  end
  subgraph pres["Presentation"]
    presenter["slidev-presenter-mode"]
    drawings["slidev-drawings"]
    nav["slidev-navigation"]
  end
  subgraph custom["Customization"]
    themes["slidev-themes"]
    styling["slidev-styling"]
  end
  subgraph ship["Export and deploy"]
    export["slidev-export"]
    deploy["slidev-deployment"]
  end

  agent -->|scaffold| quick
  agent -->|structure| layouts
  agent -->|code| code & magic
  agent -->|reveals| clicks
  agent -->|diagrams| mermaid
  agent -->|ship| export & deploy

  quick & layouts & code & magic & clicks --> deck["Presentation"]
  mermaid & layouts --> diagram["Architecture diagram"]
  export --> pdf["PDF handout"]
  deploy --> site["Hosted deck"]

  classDef blue fill:#dbeafe,stroke:#2563eb,color:#172554
  classDef amber fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef mint fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef rose fill:#ffe4e6,stroke:#e11d48,color:#881337
  classDef indigo fill:#e0e7ff,stroke:#4f46e5,color:#312e81
  classDef teal fill:#ccfbf1,stroke:#0f766e,color:#134e4a
  class quick,structure,user blue
  class syntax,layouts,components,code,magic,monaco amber
  class mermaid,plantuml,latex,clicks,transitions mint
  class presenter,drawings,nav rose
  class themes,styling,agent,deck,diagram,pdf,site indigo
  class export,deploy teal
```

## Typical skill chains

| Request | Skills the agent combines |
|---|---|
| "Create a talk about X" | `slidev-quick-start` → `slidev-syntax-guide` → `slidev-layouts` → `slidev-presenter-mode` |
| "Walk through this function" | `slidev-code-blocks` → `slidev-magic-move` → `slidev-click-animations` |
| "Add an architecture diagram" | `slidev-mermaid` (or `slidev-plantuml`) → `slidev-layouts` |
| "Make it look like our brand" | `slidev-themes` → `slidev-styling` |
| "Send me a PDF" | `slidev-export` |
| "Put it online" | `slidev-deployment` → `slidev-navigation` (routing) |

## Design principles

1. **One concern per skill** — small skills load faster and trigger more precisely than one giant guide.
2. **Descriptions are routing rules** — every `description` states what the skill covers *and when to use it*.
3. **Examples over prose** — copy-pasteable snippets, reference tables, then short agent guidelines.
4. **Verification built in** — skills end with checklists or pitfalls so the agent checks its own output.
5. **Tool-agnostic** — plain Markdown with YAML frontmatter; no agent-specific syntax inside skills.

## Distribution

- `skills/<category>/<name>/SKILL.md` — the source of truth.
- `.claude-plugin/marketplace.json` — exposes all skills as one Claude Code plugin (`strict: false`, explicit `skills` list) and is also read by the `npx skills` CLI.
- `scripts/validate-skills.mjs` — checks frontmatter, naming, fences and that every skill is declared in the manifest; runs in CI on every push and pull request.
