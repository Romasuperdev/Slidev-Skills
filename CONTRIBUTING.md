# Contributing to Slidev Skills

Thanks for helping make AI agents better at building Slidev presentations! 🎉

## Ways to contribute

- 🐛 **Report outdated or wrong syntax** — Slidev evolves; if a skill produces something that no longer renders, open an issue with the Slidev version and a minimal example.
- ✏️ **Improve a skill** — clearer instructions, better examples, missing options.
- ➕ **Propose a new skill** — open an issue first so we can agree on scope and avoid overlap.
- 📖 **Improve the docs** — README, install instructions for more agents, translations.

## Development setup

No build step is required — skills are plain Markdown.

```bash
git clone https://github.com/your-username/slidev-skills.git
cd slidev-skills
node scripts/validate-skills.mjs   # requires Node.js 18+
```

To try a skill with your agent, install from your local clone:

```bash
npx skills add ./ -a claude-code
```

To test examples, create a scratch deck:

```bash
pnpm create slidev scratch && cd scratch && pnpm dev
```

## Skill format

Each skill lives in `skills/<category>/<skill-name>/SKILL.md`:

```markdown
---
name: slidev-example
description: What the skill does and, crucially, when an agent should use it. One or two sentences.
---

# Title

## When to use / Overview
## Core syntax with copy-pasteable examples
## Options / reference tables
## Guidelines for agents (do's, don'ts, checklists)
```

### Rules

1. **`name`** must match the folder name, use lowercase letters, digits and hyphens, start with `slidev-`, and be ≤ 64 characters.
2. **`description`** (≤ 1024 characters) must say *what* and *when* — agents decide whether to load a skill from this line alone.
3. **Accuracy first** — verify every snippet against the [official Slidev docs](https://sli.dev/guide/) and, ideally, in a running deck. Do not document flags or options you have not checked.
4. **Concise** — aim for 80–250 lines. Agents pay for every token; prefer tables and short examples to prose.
5. **Self-contained** — a skill should be useful on its own, and link to related skills by name (e.g. "see `slidev-export`").
6. **Nested code fences** — when a Markdown example contains a fenced block, wrap it with a longer fence (four backticks) so it renders correctly.
7. **No secrets, no tracking** — never include real tokens, private URLs or analytics.
8. **English** for skill content, so it works for the widest range of agents and users.

### Adding a new skill

1. Create `skills/<category>/<skill-name>/SKILL.md` (use an existing category if possible).
2. Add its path to the `skills` array in `.claude-plugin/marketplace.json`.
3. Add a row to the catalog table in `README.md`.
4. Add an entry under `[Unreleased]` in `CHANGELOG.md`.
5. Run `node scripts/validate-skills.mjs`.

## Pull request process

1. Fork the repository and create a branch: `git checkout -b fix/magic-move-options`.
2. Make focused changes — one skill or topic per PR is easiest to review.
3. Use [Conventional Commits](https://www.conventionalcommits.org/) for messages, e.g. `feat(skills): add slidev-addons skill`, `fix(slidev-export): correct --range example`, `docs: add Zed install path`.
4. Make sure validation passes locally and in CI.
5. Fill in the pull request template, including the Slidev version you tested with.

Maintainers aim to review within a week. Releases follow [Semantic Versioning](https://semver.org/) as described in the [changelog](CHANGELOG.md).

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By participating you agree to uphold it.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
