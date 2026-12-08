---
name: slidev-export
description: Export Slidev decks to PDF, PNG, PPTX or Markdown with the CLI or the in-browser exporter, including click steps, slide ranges, dark mode, speaker notes and troubleshooting. Use when the user wants a PDF handout, images of slides, a PowerPoint file, or to share slides offline.
---

# Slidev Export

## Prerequisite

CLI export drives a headless Chromium through Playwright:

```bash
pnpm add -D playwright-chromium
```

## PDF (default)

```bash
slidev export                         # -> slides-export.pdf
slidev export --output handout.pdf
slidev export talk.md                 # a specific entry file
```

Set a default file name in the headmatter: `exportFilename: my-talk`.

## Useful options

| Option | Effect |
|---|---|
| `--with-clicks` | One page per click step (reveals, code steps, Magic Move) |
| `--range 1,4-6,10` | Export only some slides |
| `--dark` | Export using the dark colour scheme |
| `--with-toc` | Add a PDF outline (bookmarks) |
| `--format png` | One PNG per slide (in a folder) |
| `--format pptx` | PowerPoint file (slides are images; notes included) |
| `--format md` | Markdown file embedding PNG images |
| `--omit-background` | Transparent background (PNG) |
| `--timeout 60000` | Increase render timeout for heavy decks |
| `--wait 2000` | Extra wait before capturing (iframes, fonts, remote diagrams) |
| `--per-slide` | Render slides one by one (more reliable for complex decks) |
| `--executable-path <chrome>` | Use an installed Chrome instead of Playwright's |

### Examples

```bash
# Full handout with every reveal step and bookmarks
slidev export --with-clicks --with-toc --output handout.pdf

# Thumbnails for a blog post
slidev export --format png --range 1-3 --output thumbs

# PowerPoint for organisers who require it
slidev export --format pptx
```

## Speaker notes

```bash
slidev export-notes                   # notes-only PDF
```

## In-browser exporter

With the dev server running, open `http://localhost:3030/export` (or the export option in the navigation bar) to preview and download a PDF from the browser — no Playwright needed. Print dialogs should use "Save as PDF", margins "None" and background graphics enabled.

## PDF download in the hosted deck

```yaml
---
download: true      # adds a download button to the built SPA (exported at build time)
---
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `Cannot find module 'playwright-chromium'` | Install it as a dev dependency |
| Blank Mermaid/PlantUML/iframe content | Add `--wait 2000` or `--timeout`; ensure network access for remote resources |
| Only final state of animations | Use `--with-clicks` |
| Wrong fonts | Use `fonts.provider: none` with local fonts, or wait longer for Google Fonts |
| Export hangs in CI/Docker | Install Chromium system deps (`npx playwright install-deps chromium`) or use `--executable-path` |
| Huge PDF | Compress images in `public/`; avoid `--with-clicks` if not needed |

## Guidelines for agents

- Ask (or infer) the purpose: handout → `--with-clicks --with-toc`; quick share → plain PDF; editable request → explain PPTX slides are images and not editable text.
- Run the export and confirm the output file exists and its page count matches expectations.
- Embedded videos, tweets and live Monaco output become static; mention this when relevant.
