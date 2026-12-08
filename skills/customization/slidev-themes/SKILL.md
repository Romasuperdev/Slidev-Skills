---
name: slidev-themes
description: Select, install, configure, eject and create Slidev themes and addons. Use when the user wants a different look for the deck, asks for a theme recommendation, needs to adjust theme colours via themeConfig, or wants to build and publish a custom theme.
---

# Slidev Themes

## Using a theme

```yaml
---
theme: seriph
---
```

Name resolution:

| Value | Resolves to |
|---|---|
| `default`, `seriph`, `apple-basic`, `bricks`, `shibainu` | `@slidev/theme-<name>` (official) |
| `<name>` (any other) | `slidev-theme-<name>` (community packages) |
| `@org/slidev-theme-x` | Scoped npm package |
| `./my-theme` | Local folder |

Slidev prompts to install a missing theme in dev. In CI or non-interactive shells install it explicitly:

```bash
pnpm add -D @slidev/theme-seriph
```

Browse themes in the official gallery at https://sli.dev/resources/theme-gallery or search npm for `slidev-theme`.

## Theme configuration

Many themes expose options through `themeConfig`:

```yaml
---
theme: seriph
themeConfig:
  primary: '#0f766e'
---
```

Check the theme's README for supported keys. The primary colour is also available in CSS as `var(--slidev-theme-primary)`.

## Choosing a theme

| Context | Suggestion |
|---|---|
| Conference / technical talk | `default` or `seriph` |
| Minimal keynote style | `apple-basic` |
| Playful / workshop | `bricks`, `shibainu` |
| Brand-specific | Custom local theme |

## Ejecting a theme

Copy the current theme into the project to modify it freely:

```bash
slidev theme eject             # creates ./theme and updates the headmatter
```

## Addons

Addons add components, layouts or features without replacing the theme:

```yaml
---
addons:
  - slidev-addon-qrcode
  - ./my-local-addon
---
```

## Creating a theme

```bash
pnpm create slidev-theme
```

A theme is a package containing any of: `layouts/`, `components/`, `styles/`, `setup/`, `uno.config.ts`, plus a `package.json`:

```json
{
  "name": "slidev-theme-acme",
  "keywords": ["slidev-theme", "slidev"],
  "engines": { "slidev": ">=0.50.0" },
  "slidev": {
    "colorSchema": "both",
    "highlighter": "shiki",
    "defaults": { "fonts": { "sans": "Inter" } }
  }
}
```

Develop it with an example deck (`slidev example.md`) and publish to npm with the `slidev-theme-` prefix so `theme: acme` works.

## Guidelines for agents

- Do not switch themes silently; layouts and components differ between themes. After changing, check every slide still renders.
- Prefer `themeConfig` and `slidev-styling` tweaks over ejecting.
- Pin theme versions in `package.json` for reproducible exports.
- Respect brand guidelines: a local theme with the brand's fonts and colours beats overriding styles on every slide.
