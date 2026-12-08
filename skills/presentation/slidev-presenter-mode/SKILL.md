---
name: slidev-presenter-mode
description: Prepare and deliver Slidev talks with presenter mode - speaker notes with click markers, timer, next-slide preview, remote control from another device, camera and recording, and notes export. Use when the user is rehearsing, presenting, writing speaker notes or controlling slides remotely.
---

# Slidev Presenter Mode

## Opening presenter mode

- Run `pnpm dev` (or `slidev`), then open `http://localhost:3030/presenter`.
- Or use the presenter icon in the bottom-left navigation bar.
- Open the audience view (`http://localhost:3030/`) on the projector; both windows stay in sync.

The presenter view shows the current slide, next slide (or next click), speaker notes, a timer/clock and the click counter.

## Writing speaker notes

Notes are the last HTML comment of a slide. Markdown is supported.

```md
# Migration plan

<v-clicks>

- Freeze schema
- Dual-write
- Cut over

</v-clicks>

<!--
Start with why we cannot do a big-bang migration.

[click] Schema freeze lasts two weeks.

[click] Dual-write is the risky part — mention the rollback switch.

[click] Cut-over happens on a Sunday morning.
-->
```

`[click]` markers highlight the matching paragraph as you click; `[click:3]` targets an absolute click.

## Presenter-only content

```md
<RenderWhen context="presenter">
  <div class="text-red-500">Reminder: demo needs the VPN</div>
</RenderWhen>
```

Contexts include `main`, `slide`, `overview`, `presenter`, `previewNext`, `print`.

## Remote control

```bash
slidev --remote                 # expose on your local network
slidev --remote=my-password     # require a password for presenter access
```

The terminal prints the network URL; open `/presenter` on a phone or tablet to drive the slides. For control across networks, put the dev server behind a tunnelling tool of your choice and keep the password enabled.

## Configuration (headmatter)

```yaml
---
presenter: true        # true | dev | build — make presenter mode available in the built SPA
record: dev            # enable the built-in recorder in dev
selectable: true       # allow text selection
wakeLock: true         # keep the screen awake while presenting
---
```

## Camera and recording

Slidev includes a camera overlay and a recorder (powered by RecordRTC): use the camera and record icons in the navigation bar. Recordings are saved locally as WebM; the camera view can be moved and resized on the slide.

## Exporting notes

```bash
slidev export-notes             # PDF containing only the speaker notes
```

## Rehearsal checklist for agents

- [ ] Every content slide has notes (1–4 short sentences, not a script)
- [ ] `[click]` markers match the number of reveals
- [ ] Timer target: roughly 1–2 minutes per slide
- [ ] Demo fallbacks noted in presenter-only blocks
- [ ] Remote control tested on the venue network (or use a cable)
- [ ] Audience view in fullscreen (`f`), presenter view on the laptop screen
