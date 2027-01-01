---
name: BloodmarQ
repoUrl: https://github.com/SwonDev/BloodmarQ
projectType: real-app
category: productivity
stack: macos
description: Native Mac bookmark library with on-device semantic search, saved searches and offline page archives.
platforms:
  - macos
licenses:
  - apache-2.0
links:
  github: https://github.com/SwonDev/BloodmarQ
  website: https://swondev.github.io/BloodmarQ/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases (Apple Silicon DMG)
      url: https://github.com/SwonDev/BloodmarQ/releases/latest
tags:
  - bookmark-manager
  - read-it-later
  - local-first
  - offline-first
  - semantic-search
bestFor:
  - Apple Silicon Mac users who want to find saved links by meaning rather than title.
whyListed:
  - A native desktop application written primarily in Blood, with a local AI engine and real release artifacts.
  - Imports browser bookmarks and read-later exports, preserves saved pages, and supports persistent searches.
caveats:
  - Young project (first release December 2026), proposed as an exception to the 50-star guideline because it provides a substantial real-world native Blood application to run and study.
  - Requires an Apple Silicon Mac with macOS 15 or later; the current DMG is not notarized by Apple.
  - AI features require local models, and some operations require network access or system permissions.
seo:
  title: "BloodmarQ: Mac Bookmark Manager"
  description: BloodmarQ imports and searches bookmarks by meaning on Apple Silicon Macs, archives web pages, and is open source under the Apache 2.0 license.
  index: false
addedAt: 2027-01-01
submittedBy: SwonDev
---

## What it does

BloodmarQ is a bookmark library for people who remember what a page was about but not its title. It can organize copied links, search by meaning, and retain an offline copy of archived pages when their original address stops working. Version 0.4.0 adds saved searches and imports from Safari, Chrome, Firefox and supported read-later exports, including Pocket and Omnivore.

For developers, the application provides an example of a native macOS UI written in Blood rather than a web wrapper. The repository also contains supporting code for the local AI engine, and documents a Model Context Protocol integration for tools that need to search and manage the library.

## Install

Download the DMG from [GitHub Releases](https://github.com/SwonDev/BloodmarQ/releases/latest). The README describes first-run macOS permissions, the local model choices and the source build requirements. The app is currently free and Apache-2.0 licensed.

## Compared with

[Karakeep](/apps/karakeep/) is a self-hosted web and mobile bookmark archive. BloodmarQ instead runs on an Apple Silicon Mac and focuses on a desktop library, its built-in browser and local semantic search. It is not a replacement for a cross-platform hosted reading service.
