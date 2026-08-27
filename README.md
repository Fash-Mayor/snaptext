# SnapText 📸

<img src="public/icons/icon-192.png" width="72" alt="SnapText icon" />

Turn code, logs, or plain text into a polished, shareable screenshot — right in your browser. Paste something in, pick a gradient, a font, and some padding, and export a crisp PNG in one click.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white) ![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8)

## Why this exists

A plain code snippet or terminal log doesn't look like much dropped into a tweet or a Slack message. SnapText exists to close that gap in the browser, in one step: paste the text, style the canvas, hit export. No account, no upload — the image is rendered and downloaded entirely on-device.

## Features

- **Live canvas preview** — the styled "code window" (complete with macOS-style traffic-light dots) updates instantly as you type or change any option.
- **3 background gradients, 3 fonts, 3 padding presets** — enough range to fit a quick log dump or a "cinematic" hero-style code shot.
- **One-click PNG export** — rendered at 2x pixel density via `html-to-image` and downloaded straight to your device, ready for social media.
- **Installable PWA** — add it to your home screen or desktop dock and launch it standalone, no browser chrome, with its own app icon.

## Tech stack

| Layer | Tool |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Image export | [html-to-image](https://github.com/bubkoo/html-to-image) |
| Tooling | ESLint, TypeScript strict mode |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build       # production build
npm start            # serve the production build
```

To install it as an app: open the deployed site, then use your browser's install prompt (the install icon in Chrome/Edge's address bar, or "Add to Home Screen" on iOS/Android Safari/Chrome).

## Project structure

```
app/               # Next.js App Router: the SnapText page, layout, manifest, generated icons
public/icons/       # Generated PWA icons
scripts/            # One-off script that generates the app icon (no source logo exists for this one)
```
