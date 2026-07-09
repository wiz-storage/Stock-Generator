# 🍅 Tomato Stock Generator

An MVP prototype of a production tool for generating stock **Icons** and **Backgrounds** with AI.
It is **not** a general image generator — it is optimised for fast, repeated stock-asset production.

Built with **Next.js (App Router) + TypeScript**, statically exported and auto-deployed to
**GitHub Pages** via GitHub Actions.

> **Note on generation:** this MVP has no AI backend wired up. Instead it ships a fully working
> **procedural mock generator** that synthesises real, styled, downloadable vector assets
> (a tomato mascot for icons, scattered/organic patterns for backgrounds). Every part of the
> flow — generate → preview → repeat → download — works end to end. Swapping in a real model
> means replacing `renderSvg()` in `lib/generator.ts` and the awaited call in `handleGenerate()`.

## Flow

`type 선택 → style 선택 → keyword 입력 → hashtag / reference (option) → Generate → preview 즉시 업데이트 → 결과 확인 → 재생성 → 다운로드(확장자 선택)`

## Feature checklist (from spec)

| Requirement | Status |
| --- | --- |
| Type toggle (Icon / Background) | ✅ |
| 10 icon styles / 17 background styles (spec tables) | ✅ |
| Keyword prompt + optional hashtags + optional reference upload | ✅ |
| Generate → preview updates immediately, repeatable | ✅ |
| PNG output always **transparent** | ✅ (never fills the canvas) |
| SVG preserves **stroke** info for outline/monoline styles | ✅ (authored with real strokes) |
| Icon formats: PNG / SVG / PNG+SVG · Background: PNG / JPEG / PNG+JPEG | ✅ |
| Download → start download, then **"Download Complete"** modal | ✅ |
| Generic **Error** modal on any Generate/Upload/Preview/Download failure | ✅ |
| Filename rule `TYPE_STYLE_KEYWORD_SUBJECT_NUMBER` | ✅ |
| Export resolution 3000–4000px | ✅ (icon 3000px, background 4000px) |

> The 35–45 MB target file size is a backend/model concern (real raster output at that
> resolution), not something a client-side vector mock should artificially inflate to.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Project structure

```
app/
  layout.tsx / page.tsx     # shell + main flow orchestration (client state)
  globals.css               # full cream/tomato design system
  fonts.ts                  # Baloo 2 (display) + Nunito (body), self-hosted
components/                 # Header, TypeToggle, Preview, StyleGrid, PromptPanel,
                            # GenerateButton, DownloadBar, Modal, icons
lib/
  styles.ts                 # icon/background style tables + format options
  generator.ts              # procedural, deterministic SVG generator
  download.ts               # PNG(transparent)/JPEG/SVG export + filename rule
  types.ts
.github/workflows/deploy.yml
```

## Deployment (GitHub Pages)

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source = GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the static export
   and publishes it. The base path (`/<repo-name>`) is injected automatically via
   `NEXT_PUBLIC_BASE_PATH`, so it works for both project and user/org sites.
