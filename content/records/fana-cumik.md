---
name: Fana Cumik
repoUrl: https://github.com/MasFana/FanaCumik-App
projectType: real-app
category: media
stack: kmp
summary: Manga and webtoon reader sharing one Compose Multiplatform UI across Android, desktop and the browser. Reads paged and continuous long-strip chapters, keeps reading checkpoints in SQLite and saves chapters for offline reading on Android and desktop, while the browser build keeps its history in browser storage.
description: Open-source manga and webtoon reader for Android, desktop and the web, with paged and continuous long-strip reading modes.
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
bestFor:
  - Readers who follow long-strip webtoons and want the same library and progress on phone, desktop and browser.
  - Kotlin developers looking for a shipped Compose Multiplatform app that also compiles to Kotlin/Wasm for the browser.
whyListed:
  - Tall webtoon strips are sliced from the image cache into tiles of at most 2048 px, so very long chapters stay sharp instead of being downscaled by the GPU texture limit.
  - "Android and desktop keep reading checkpoints in bundled SQLite, and the history list compacts many chapters of one series into a single row."
  - The browser build is a real Kotlin/Wasm app on Cloudflare Pages with two same-origin proxy functions, so the native builds fetch directly while the web build works without upstream CORS headers.
caveats:
  - "Young project (first release December 2026), listed as an exception to the 50-star guideline because it already ships signed Android, desktop and browser builds of a complete reader rather than a sample."
  - "Offline chapter downloads and the SQLite checkpoints are Android and desktop features. The browser build keeps its history in browser storage and cannot write download files."
  - The catalog reads third-party manga sites through the separate FanaCumik-API service, so what those sites host, and whether a source still works after a site redesign, are outside the app's control.
  - Not on F-Droid or the Play Store; the signed APK is published on GitHub Releases.
seo:
  title: "Fana Cumik: Manga and Webtoon Reader"
  description: Fana Cumik is an open-source manga and webtoon reader for Android, desktop and the web, with paged right-to-left, left-to-right and webtoon modes.
  index: false
addedAt: 2026-12-06
submittedBy: MasFana
---
Fana Cumik is a manga and webtoon reader written in Kotlin Multiplatform with
Compose Multiplatform for the UI. The same shared module drives an Android
app, a desktop JVM app and a Kotlin/Wasm browser build, with platform folders
only for the parts that cannot be shared (window setup, insets, the Android
image decoder and the Skia tile decoder).
## What it does
Readers start on a Sources screen, pick one of the live sources served by
[FanaCumik-API](https://github.com/MasFana/FanaCumik-API), search or browse a
catalog, then read. Reading happens in one of three modes per series:
continuous webtoon scrolling, paged right-to-left, or paged left-to-right,
with chapter transition dividers that either stop or glide through when
auto-next is on. On Android and desktop a chapter or a whole series can be
saved for offline reading, and the reader resumes from a stored page index, or
from a fractional scroll offset for webtoons. In the browser the same reader
works against the same API, but history lives in browser storage and there is
no offline download, because the browser build cannot write files.
## What is worth reading in the code
The platform folders are the interesting part: the same UI layer runs over
three image paths. Android reads tall strips with BitmapRegionDecoder, desktop
uses a Skia surface, and the browser decodes through the Wasm image path, all
feeding the same two-job scheduler that promotes in-flight preloads when the
reader scrolls.
History is a second seam. Android and desktop write checkpoints to bundled
SQLite, where a window function keeps one row per series instead of one row per
chapter, and the browser keeps the same shape in browser storage so the history
screen and the resume behaviour look identical on every platform.
The browser deployment is also worth a look if you ship Kotlin/Wasm: the site
is static, and two same-origin functions proxy the API and images because the
upstream image hosts send no CORS headers, which keeps the native builds on
direct requests.
