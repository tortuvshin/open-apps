---
name: CineShot Studio
repoUrl: https://github.com/ylty1516/cineshot-studio
category: media
stack: javascript
description: Local-first browser screen recorder and product demo video editor with damped spring auto-zoom, OBS MP4 motion scanning, audio waveforms, and WebCodecs H.264 MP4 export.
platforms:
  - web
  - windows
licenses:
  - mit
tags:
  - local-first
  - offline-first
  - privacy
  - foss-alternative
  - webcodecs
  - screen-recorder
  - video-editor
relations:
  - type: alternative-to
    to: loom
links:
  website: https://jungal.live/studio/
distribution:
  channels:
    - type: web-app
      label: Web app
      url: https://jungal.live/studio/
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/ylty1516/cineshot-studio/releases/latest
bestFor:
  - Windows, Linux, and browser developers who want Screen Studio-style spring-zoomed product demos without buying a Mac or uploading footage to a cloud editor.
  - Turning raw OBS Studio or Windows Snipping Tool MP4 recordings into 60fps 16:9, 1:1, or 9:16 social demos using local pixel-motion auto-zoom.
whyListed:
  - Implements a real damped harmonic spring camera, 320-bin audio waveform slicing, non-linear 48kHz AAC audio assembly, and hardware WebCodecs H.264 + mp4-muxer export entirely in TypeScript with zero cloud dependencies.
  - Works immediately in Chrome or Edge without login or installation, and exposes a clean, readable engine codebase under MIT.
caveats:
  - Open-core model: the TypeScript engine and browser build are MIT-licensed (free hosted web studio exports 720p with a small corner pill badge), while 1080p/4K zero-watermark export and a standalone offline Windows .exe launcher are sold separately.
  - Hardware H.264 MP4 export requires a browser with WebCodecs VideoEncoder support (Chrome or Edge); older browsers fall back to WebM.
seo:
  title: "CineShot Studio: Open-Source Local Screen Recorder & Demo Editor"
  description: CineShot Studio is an MIT-licensed local-first browser screen recorder and demo editor with damped spring auto-zoom, OBS MP4 motion hotspot scanning, and WebCodecs H.264 MP4 export.
addedAt: 2026-12-21
updatedAt: 2026-12-21
submittedBy: ylty1516
---

## What it does

CineShot Studio records your screen, webcam, and microphone or imports existing `.mp4` / `.webm` captures from OBS Studio or Windows Snipping Tool, then wraps them in studio wallpapers, browser chrome, damped harmonic spring-physics zoom keyframes, and non-linear timeline edits (trim, split, dead-pause removal, and `0.5x–4x` speed ramps). For imported videos without click telemetry, a local motion-activity analyzer scans downscaled frame differences in under a second to place non-overlapping spring zoom hotspots. Audio is decoded into 320-bin timeline waveforms and re-assembled with cosine anti-click ramps into synced 48kHz stereo AAC alongside hardware WebCodecs H.264 `+faststart` MP4 output — zero bytes ever leave the browser.

## Who it is for

Indie developers, SaaS makers, and technical writers on Windows, Linux, or macOS who need fast 60fps product launch videos and GitHub README GIFs without cloud uploads or recurring subscriptions. For developers studying browser media pipelines, `engine/` is a self-contained TypeScript reference covering damped spring physics, WebCodecs `VideoEncoder`/`AudioEncoder`, `mp4-muxer`, and offline canvas motion-hotspot clustering.
