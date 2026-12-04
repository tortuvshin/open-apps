---
name: LumaView
repoUrl: https://github.com/ixiehao/LumaView
category: media
stack: macos
description: Browse images in a folder with the keyboard, inspect EXIF details, and read PDFs.
platforms:
  - macos
licenses:
  - mit
links:
  website: https://ixiehao.github.io/LumaView/
tags:
  - image-viewer
  - animated-webp
  - pdf-viewer
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: Apple silicon and Intel DMGs
      url: https://github.com/ixiehao/LumaView/releases/latest
      verified: true
bestFor:
  - Browsing an existing image folder from Finder without importing it.
  - Checking EXIF information and quickly paging through PDFs or animations.
whyListed:
  - Opens straight from Finder and pages through the folder with the arrow keys, no import or library step.
  - Plays animated GIF and WebP and keeps the reading position in PDFs, in a ~2 MB native app.
caveats:
  - Young project (first release October 2026), listed as an exception to the 50-star guideline because it is a polished native viewer with regular releases and separate Apple silicon and Intel builds.
  - Requires macOS 12 or later and a DMG for your Mac's architecture.
  - Current downloads are ad-hoc signed and lack Apple notarization.
seo:
  index: false
  title: "LumaView: Open Source Image Viewer for Mac"
  description: LumaView is a native, MIT-licensed image viewer for macOS for browsing folders with the keyboard, checking EXIF data, playing animations and reading PDFs.
addedAt: 2026-11-30
updatedAt: 2026-12-03
submittedBy: ixiehao
---

Open a picture from Finder and move to nearby images with the arrow keys. The
viewer supports zoom, pan and rotation, plays animated GIF and WebP files, and
remembers the reading position in a PDF. Windows keep independent browse and
zoom state when you compare images.

The source is useful for studying Finder integration, folder browsing and
document display in a native Swift macOS app. The project includes
[development and verification documentation](https://github.com/ixiehao/LumaView/tree/main/docs).

[Current DMGs](https://github.com/ixiehao/LumaView/releases/latest) are split
between Apple silicon and Intel. Both require macOS 12 or later. The packages
are not Apple-notarized, and the README covers first launch.
