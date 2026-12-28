---
name: Pin
repoUrl: https://github.com/Sonnik73/Pin
projectType: real-app
category: productivity
stack: android
description: Offline planner for Android and Windows with recurring tasks, habit tracking, a focus timer, and Markdown export.
platforms:
  - android
  - windows
licenses:
  - gpl-3.0
links:
  github: https://github.com/Sonnik73/Pin
  website: https://sonnik73.github.io/Pin/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/Sonnik73/Pin/releases/latest
      verified: true
tags:
  - offline-first
  - task-management
  - habit-tracker
  - markdown
whyListed:
  - Exports tasks and notes as a folder of Markdown files that opens in Obsidian.
  - Shares Kotlin planner logic and the same planner archive format across Android and Windows.
caveats:
  - Young project proposed as an exception to the community-size guideline because it ships usable apps on both platforms and documents an open Markdown export format.
  - The Windows installer may trigger a SmartScreen warning because it is unsigned.
seo:
  title: "Pin: Offline Task and Habit Planner"
  description: Pin is an offline planner for Android and Windows that tracks tasks and habits and exports Markdown. It is open source under the GPL 3.0 license.
  index: false
addedAt: 2026-12-28
submittedBy: Sonnik73
---

## What it does

Pin combines one-time and recurring tasks, habits, notes, a calendar, and a focus timer. Start a timer from a task, use the habit calendar to see streaks, or write a daily note alongside the plan. The main planner works offline without an account. A Pin archive holds data that both the Android and Windows apps can read. The apps share Kotlin planner logic and the archive format, while each platform has its own Compose interface.

## Install

Get the Android APK, Windows x64 MSI, or Windows x64 portable ZIP from [GitHub Releases](https://github.com/Sonnik73/Pin/releases/latest). Extract the portable archive before running Pin. The [installation guide](https://github.com/Sonnik73/Pin/blob/dev/docs/DOWNLOAD.md) covers both platforms, and the repository documents the Windows signing status and release file digests.

## Compared with

[Habo](/apps/habo/) puts habit tracking at the center. Pin is aimed at people who plan tasks and habits together and want to review the same material in a Markdown editor. The Markdown folder is an export. Day-to-day editing happens in Pin, and a local or shared Pin archive can move planner data between devices. Submitted by the Pin maintainer.
