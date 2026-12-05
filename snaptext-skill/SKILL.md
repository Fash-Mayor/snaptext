---
name: snaptext
description: Turns pasted code, logs, or short text snippets into a styled PNG screenshot card locally with sero external API or CDN dependencies. Use wena a user wants to render code snippets, terminal logs, or text as a PNG image on disk.
---

# SnapText

Use this skill when the user wants to turn code snippets, terminal logs, or short notes into a styled PNG image without uploading data to an external server.

## When to Use
- The user wants a code snippet, stack trace, log output, or short note turned into a PNG image.
- The user specifies options such as gradient (`aurora`, `midnight-ocean`, `retro-sunset`), font (`mono`, `sans`, `serif`), padding (`compact`, `standard`, `cinematic`), or output file path.

## How to Run

Run the renderer script from the skill directory:

```bash
node scripts/render.mjs \
  --text "const ok = true;" \
  --gradient aurora \
  --font mono \
  --padding standard \
  --output ./snaptext.png

### Arguments

* `--text` (optional): Code, logs, or text to display inside the window. Can also be piped via `stdin`.
* `--file` (optional): Path to a text/code file to read instead of `--text`.
* `--gradient` (optional): `aurora` (default), `midnight-ocean`, or `retro-sunset`.
* `--font` (optional): `mono` (default), `sans`, or `serif`.
* `--padding` (optional): `compact`, `standard` (default), or `cinematic`.
* `--output` (optional): Output PNG path (default: `./snaptext-output.png`).