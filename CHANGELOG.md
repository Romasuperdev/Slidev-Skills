# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Versioning policy:

- **MAJOR** — a skill is removed or renamed, or the repository layout changes in a way that breaks installs.
- **MINOR** — a new skill, or significant new sections in existing skills.
- **PATCH** — corrections, clarified wording, updated examples.

## [Unreleased]

## [1.0.0] - 2026-12-08

### Added

- 20 Slidev skills in eight categories:
  - Getting started: `slidev-quick-start`, `slidev-project-structure`
  - Content: `slidev-syntax-guide`, `slidev-layouts`, `slidev-components`
  - Code: `slidev-code-blocks`, `slidev-magic-move`, `slidev-monaco-editor`
  - Visuals: `slidev-mermaid`, `slidev-plantuml`, `slidev-latex`
  - Animations: `slidev-click-animations`, `slidev-transitions`
  - Presentation: `slidev-presenter-mode`, `slidev-drawings`, `slidev-navigation`
  - Customization: `slidev-themes`, `slidev-styling`
  - Export & deploy: `slidev-export`, `slidev-deployment`
- Claude Code plugin marketplace manifest (`.claude-plugin/marketplace.json`).
- Installation guide for `npx skills`, the Claude Code plugin and manual setup.
- `scripts/validate-skills.mjs` and a GitHub Actions workflow that validates every skill.
- Architecture overview (`docs/ARCHITECTURE.md`).
- Contributing guide, Code of Conduct, issue and pull request templates, MIT license.

[Unreleased]: https://github.com/your-username/slidev-skills/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/your-username/slidev-skills/releases/tag/v1.0.0
