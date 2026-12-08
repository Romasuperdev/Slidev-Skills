---
name: slidev-deployment
description: Build and deploy Slidev decks as static websites to GitHub Pages, Netlify, Vercel, Cloudflare Pages or Docker, including base paths, SPA routing and multiple decks. Use when the user wants to publish slides online, share a link, host a deck, or set up CI deployment.
---

# Slidev Deployment

## Build

```bash
slidev build                     # -> dist/
slidev build --base /my-talk/    # when served from a sub-path
slidev build --out public-site   # custom output folder
slidev build --download          # also bundle a downloadable PDF
```

The output is a static single-page app: any static host works. Preview locally with `npx vite preview` or any static server.

### SPA routing

Slide URLs (`/5`, `/presenter`) need a fallback to `index.html`. Either configure a rewrite on the host (see below) or use hash routing:

```yaml
---
routerMode: hash
---
```

## GitHub Pages (GitHub Actions)

`.github/workflows/deploy.yml`:

```yaml
name: Deploy slides

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 'lts/*'
      - run: npm ci
      - run: npx slidev build --base /${{ github.event.repository.name }}/
      - run: cp dist/index.html dist/404.html   # SPA fallback
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then in the repository: **Settings → Pages → Source: GitHub Actions**.

## Netlify

`netlify.toml`:

```toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Vercel

`vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Cloudflare Pages

Build command `npm run build`, output directory `dist`. Add `public/_redirects` containing:

```
/*    /index.html   200
```

## Docker

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx slidev build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
RUN printf 'server { listen 80; root /usr/share/nginx/html; location / { try_files $uri /index.html; } }' \
    > /etc/nginx/conf.d/default.conf
```

## Several decks in one site

```bash
slidev build talks/intro.md --base /intro/ --out dist/intro
slidev build talks/advanced.md --base /advanced/ --out dist/advanced
```

Add a small `dist/index.html` linking to each deck.

## Guidelines for agents

- Always match `--base` to the URL path (repository name on GitHub Pages project sites).
- Add the SPA fallback (404.html copy, redirects or rewrites) or set `routerMode: hash`.
- Decide whether presenter mode should ship publicly (`presenter: build` vs `dev`); protect it with a password via `--remote` only for live sessions.
- Commit the lockfile so CI builds are reproducible.
- After deploying, open the URL, navigate to a deep link (e.g. `/3`) and reload to confirm routing works.
