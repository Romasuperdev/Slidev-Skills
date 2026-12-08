<div align="center">

# 🎞️ Slidev Skills

**20 agent skills that teach AI coding assistants to build great [Slidev](https://sli.dev) presentations.**

Write a prompt, get a polished deck — with layouts, code walkthroughs, diagrams, animations, speaker notes, PDF export and one-click deployment.

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/skills-20-blue.svg)](#-skills-catalog)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills%20(SKILL.md)-indigo.svg)](#-compatibility)
[![Validate](https://github.com/your-username/slidev-skills/actions/workflows/validate.yml/badge.svg)](.github/workflows/validate.yml)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Quick install](#-quick-install) · [Skills](#-skills-catalog) · [Example prompts](#-example-prompts) · [Compatibility](#-compatibility) · [Contributing](CONTRIBUTING.md)

</div>

---

## ✨ Why Slidev Skills?

Slidev is a fantastic "slides as code" tool, but it has a lot of syntax to remember: frontmatter keys, layout slots, click directives, Magic Move fences, export flags… AI agents often get these details subtly wrong.

These skills give your agent **focused, accurate, task-sized instructions** it loads only when needed:

- ✅ **Correct syntax** — separators, slots, fences and directives that actually render
- 🧭 **Good judgment** — which layout, how many clicks, when to split a slide
- 🧪 **Checklists** — so the agent verifies its work before handing it back
- 🔌 **Portable** — plain `SKILL.md` files that work in Claude Code, Cursor, Codex, Windsurf and many more

## 🚀 Quick install

The fastest way, for any supported agent, uses the open-source [`skills` CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add your-username/slidev-skills
```

The CLI detects your installed agents and asks where to install. Useful variants:

```bash
npx skills add your-username/slidev-skills --list                        # preview the 20 skills
npx skills add your-username/slidev-skills -a claude-code -a cursor      # target specific agents
npx skills add your-username/slidev-skills -g                            # install globally (all projects)
npx skills add your-username/slidev-skills --skill slidev-mermaid        # just one skill
```

## 🧩 Claude Code plugin

This repository is also a Claude Code plugin marketplace. Inside Claude Code:

```text
/plugin marketplace add your-username/slidev-skills
/plugin install slidev-skills@slidev-skills
```

All 20 skills become available and Claude loads the relevant one automatically when you work on slides. Update later with `/plugin marketplace update slidev-skills`.

## 🛠️ Manual installation

Clone the repo and copy (or symlink) the skill folders into your agent's skills directory. Each skill is a folder containing a `SKILL.md`.

```bash
git clone https://github.com/your-username/slidev-skills.git
cd slidev-skills

# Example: Claude Code, user-level (available in every project)
mkdir -p ~/.claude/skills
cp -R skills/*/* ~/.claude/skills/

# Example: project-level for the current repo only
mkdir -p ../my-talk/.claude/skills
cp -R skills/*/* ../my-talk/.claude/skills/
```

Common skills locations:

| Agent | Project scope | User scope |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.codex/skills/` |
| Windsurf | `.windsurf/skills/` | `~/.codeium/windsurf/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| GitHub Copilot | `.github/skills/` | — |

> Paths evolve as tools add skills support — check your agent's documentation, or let `npx skills add` pick the right location for you.

**Agents without native skills support?** Point the agent at the files instead, for example in `AGENTS.md`, `.cursorrules` or a project rule: *"When working on Slidev slides, read the relevant file in `skills/**/SKILL.md` first."*

## 📚 Skills catalog

| Category | Skill | What it helps the agent do |
|---|---|---|
| **Getting started** | [`slidev-quick-start`](skills/getting-started/slidev-quick-start/SKILL.md) | Scaffold a deck, run the dev server, follow a slide-writing workflow |
| | [`slidev-project-structure`](skills/getting-started/slidev-project-structure/SKILL.md) | Organise components, layouts, assets, setup files and split decks |
| **Content** | [`slidev-syntax-guide`](skills/content/slidev-syntax-guide/SKILL.md) | Separators, headmatter, frontmatter, notes, MDC, inline Vue |
| | [`slidev-layouts`](skills/content/slidev-layouts/SKILL.md) | Pick and configure built-in layouts and slots, build custom ones |
| | [`slidev-components`](skills/content/slidev-components/SKILL.md) | Toc, Arrow, Transform, embeds, LightOrDark and custom components |
| **Code** | [`slidev-code-blocks`](skills/code/slidev-code-blocks/SKILL.md) | Shiki highlighting, line steps, line numbers, TwoSlash, snippets |
| | [`slidev-magic-move`](skills/code/slidev-magic-move/SKILL.md) | Animate code between versions, refactoring walkthroughs |
| | [`slidev-monaco-editor`](skills/code/slidev-monaco-editor/SKILL.md) | Live-editable, diff and runnable code on slides |
| **Visuals** | [`slidev-mermaid`](skills/visuals/slidev-mermaid/SKILL.md) | Flowcharts, sequences, ER, timelines with theming and reveals |
| | [`slidev-plantuml`](skills/visuals/slidev-plantuml/SKILL.md) | UML and C4 diagrams, self-hosted server for privacy |
| | [`slidev-latex`](skills/visuals/slidev-latex/SKILL.md) | KaTeX formulas, step-by-step derivations, chemistry |
| **Animations** | [`slidev-click-animations`](skills/animations/slidev-click-animations/SKILL.md) | v-click, v-clicks, v-switch, v-mark, v-motion |
| | [`slidev-transitions`](skills/animations/slidev-transitions/SKILL.md) | Slide transitions, forward/back pairs, View Transitions morphs |
| **Presentation** | [`slidev-presenter-mode`](skills/presentation/slidev-presenter-mode/SKILL.md) | Speaker notes with click markers, remote control, recording |
| | [`slidev-drawings`](skills/presentation/slidev-drawings/SKILL.md) | Live annotations, persisted drawings, draggable elements |
| | [`slidev-navigation`](skills/presentation/slidev-navigation/SKILL.md) | Shortcuts, routes, slide links and aliases, custom keys |
| **Customization** | [`slidev-themes`](skills/customization/slidev-themes/SKILL.md) | Choose, configure, eject and create themes and addons |
| | [`slidev-styling`](skills/customization/slidev-styling/SKILL.md) | UnoCSS, scoped and global CSS, fonts, dark mode, brand tokens |
| **Export & deploy** | [`slidev-export`](skills/export/slidev-export/SKILL.md) | PDF, PNG, PPTX, Markdown, click steps, troubleshooting |
| | [`slidev-deployment`](skills/export/slidev-deployment/SKILL.md) | GitHub Pages, Netlify, Vercel, Cloudflare, Docker |

## 💬 Example prompts

You don't need to name the skills — describe what you want and the agent picks the right ones.

### Create a presentation

> Create a Slidev presentation for a 20-minute talk called "Shipping Faster with Feature Flags" for backend engineers. Use the seriph theme, include an agenda, a section slide for each part, and speaker notes on every content slide.

> Turn `docs/architecture.md` into a 12-slide Slidev deck for our new hires. Keep one idea per slide.

### Show code

> On the slide about retries, walk through the `fetchWithRetry` function from `src/http.ts` step by step, highlighting the backoff logic last.

> Add a Magic Move slide that shows how we refactored the callback version of `loadUser` into async/await in four steps.

### Add a diagram

> Add a slide after "Architecture" with a Mermaid flowchart of the request path: browser → CDN → API gateway → auth service and orders service → Postgres. Reveal the services on click.

> Draw the checkout flow as a PlantUML sequence diagram, using our self-hosted server at `http://plantuml.internal:8080`.

### Polish & present

> Make the bullet lists reveal one by one, add a fact slide for "40% fewer incidents", and use slide-left/slide-right transitions.

> Restyle the deck with our brand colours (#0F766E and #F59E0B) and the Inter font, and make sure it works in dark mode.

### Export & share

> Export the slides to a PDF handout including every click step, with bookmarks, named `feature-flags-handout.pdf`.

> Deploy this deck to GitHub Pages with a GitHub Actions workflow so it's available at `https://<user>.github.io/feature-flags-talk/`.

## 🖥️ Compatibility

Skills follow the open **Agent Skills** format: a folder with a `SKILL.md` file containing YAML frontmatter (`name`, `description`) and Markdown instructions. They work with any agent that supports skills, including:

- **Claude Code** (skills and plugin marketplace)
- **Cursor**
- **OpenAI Codex**
- **Windsurf**
- **Gemini CLI**, **GitHub Copilot**, **OpenCode**, **Cline**, **Roo Code** and more via `npx skills`

The instructions target current Slidev releases (v0.50+). Requirements for the decks themselves: Node.js 18+ (20+ recommended).

## 🗂️ Repository structure

```text
slidev-skills/
├── .claude-plugin/
│   └── marketplace.json        # Claude Code plugin marketplace manifest
├── skills/
│   ├── getting-started/        # slidev-quick-start, slidev-project-structure
│   ├── content/                # slidev-syntax-guide, slidev-layouts, slidev-components
│   ├── code/                   # slidev-code-blocks, slidev-magic-move, slidev-monaco-editor
│   ├── visuals/                # slidev-mermaid, slidev-plantuml, slidev-latex
│   ├── animations/             # slidev-click-animations, slidev-transitions
│   ├── presentation/           # slidev-presenter-mode, slidev-drawings, slidev-navigation
│   ├── customization/          # slidev-themes, slidev-styling
│   └── export/                 # slidev-export, slidev-deployment
├── docs/ARCHITECTURE.md        # how the skills fit together
├── scripts/validate-skills.mjs # frontmatter & manifest checks (run in CI)
├── CHANGELOG.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for a diagram of how an agent combines the skills.

## 🤝 Contributing

New skills, fixes for outdated syntax and better examples are very welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), then run:

```bash
node scripts/validate-skills.mjs
```

Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## 🙏 Acknowledgements

- [Slidev](https://sli.dev) by Anthony Fu and contributors — all syntax and features described here belong to that project; refer to the [official docs](https://sli.dev/guide/) as the source of truth.
- The [Agent Skills](https://github.com/vercel-labs/skills) ecosystem and the Claude Code plugin system.
- Skill catalogue organisation inspired by [yoanbernabeu/slidev-skills](https://github.com/yoanbernabeu/slidev-skills).

Slidev Skills is a community project and is not affiliated with Slidev.

## 📄 License

[MIT](LICENSE)
