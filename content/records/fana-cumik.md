---
name: Fana Cumik
repoUrl: https://github.com/MasFana/FanaCumik-App
projectType: real-app
category: media
stack: kmp
summary: Manga and webtoon reader sharing one Compose Multiplatform UI across Android, Desktop (JVM) and the browser (Kotlin/Wasm), with a source catalog, HD long-strip webtoon tiling, paged RTL/LTR modes, offline chapter downloads and compacted reading history in SQLite.
description: Open-source manga and webtoon reader for Android, desktop and the web, with offline chapter downloads and reading history.
sourceDescription: Kotlin Multiplatform manga and webtoon reader for Android, Desktop and Web.
platforms:
  - android
  - windows
  - linux
  - web
  - desktop
licenses:
  - mit
links:
  github: https://github.com/MasFana/FanaCumik-App
  website: https://app.fmo.qzz.io
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/MasFana/FanaCumik-App/releases/latest
    - type: website
      label: Web app
      url: https://app.fmo.qzz.io
tags:
  - manga
  - webtoon
  - reader
  - kotlin-multiplatform
  - compose-multiplatform
  - wasm
  - offline-first
bestFor:
  - Readers who follow long-strip webtoons and want one app on phone, desktop and browser with the same library and progress.
  - Kotlin developers looking for a shipped Compose Multiplatform app that also compiles to Kotlin/Wasm for the browser.
whyListed:
  - Tall webtoon strips are sliced from the image cache into tiles of at most 2048 px, so 900x16000 px chapters stay sharp instead of being downscaled by the GPU texture limit.
  - "Reader state is one shared ViewModel: webtoon scroll offsets and page indices are checkpointed to bundled SQLite, and the history list compacts many chapters into one row per series."
  - The browser build is a real Kotlin/Wasm app on Cloudflare Pages with two same-origin proxy functions, so the desktop and Android builds talk to the API directly while the web build keeps working without CORS headers upstream.
caveats:
  - The catalog is a client for the separate FanaCumik-API service, which scrapes third-party manga sites; what those sites host is outside the app's control.
  - Third-party content means a source can break when an upstream site changes its markup.
  - Not on F-Droid or the Play Store; the signed APK ships on GitHub Releases.
addedAt: 2026-12-05
submittedBy: MasFana
---
Fana Cumik is a manga and webtoon reader written in Kotlin Multiplatform with
Compose Multiplatform for the UI. The same `shared/` module drives an Android
app, a desktop JVM app and a Kotlin/Wasm browser build, with platform folders
only for the parts that cannot be shared (window setup, insets, the Android
`BitmapRegionDecoder` and the Skia tile decoder).
## What it does
Readers start on a Sources screen, pick one of the live sources served by
[FanaCumik-API](https://github.com/MasFana/FanaCumik-API), search or browse a
catalog, then read. Reading happens in one of three modes per series: continuous
webtoon scrolling, paged right-to-left, or paged left-to-right, with chapter
transition dividers that either stop or glide through when auto-next is on.
Chapters and whole series can be saved offline, and the reader resumes from a
stored page index (or a fractional scroll offset for webtoons).
## What is worth reading in the code
- `ReaderImages.kt` owns one image per visible slot with a two-job scheduler and
  a single speculative preload, so scrolling does not queue duplicate requests.
- `ReaderBehavior.kt` holds the chrome-hiding rules, timed auto-scroll and the
  chapter dividers; auto-scroll stops on any pointer input.
- `ReadingHistory.kt` uses `ROW_NUMBER()` in SQLite so a binge-read series shows
  up once in history instead of once per chapter.
- `shared/src@android`, `shared/src@jvm` and the Wasm target show the same UI
  layer over three different image decoders.
